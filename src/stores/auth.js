import { defineStore } from 'pinia'

const TOKEN_KEY = 'endterm-taskflow-token'
const USER_KEY = 'endterm-taskflow-user'
const USERS_KEY = 'endterm-taskflow-demo-users'

const demoUsers = [
  { name: 'Admin', email: 'admin@taskflow.com', password: 'Admin123!', role: 'admin' },
  { name: 'Student', email: 'student@taskflow.com', password: 'Vue12345!', role: 'member' },
]

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function getAllUsers() {
  return [...demoUsers, ...readStorage(USERS_KEY, [])]
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: readStorage(TOKEN_KEY, ''),
    user: readStorage(USER_KEY, null),
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token && state.user),
    isAdmin: (state) => state.user?.role === 'admin',
  },

  actions: {
    register(form) {
      const email = form.email.trim().toLowerCase()

      if (getAllUsers().some((u) => u.email === email)) {
        throw new Error('Email is already registered')
      }
      if (form.password.length < 8) {
        throw new Error('Password must contain at least 8 characters')
      }

      const customUsers = readStorage(USERS_KEY, [])
      customUsers.push({
        name: form.name.trim(),
        email,
        password: form.password,
        role: 'member',
      })

      localStorage.setItem(USERS_KEY, JSON.stringify(customUsers))
      this.login(email, form.password)
    },

    login(email, password) {
      const cleanEmail = email.trim().toLowerCase()
      const found = getAllUsers().find(
        (u) => u.email === cleanEmail && u.password === password
      )

      if (!found) {
        throw new Error('Incorrect email or password')
      }

      const user = {
        name: found.name,
        email: found.email,
        role: found.role,
      }
      const token = `demo-${crypto.randomUUID()}`

      localStorage.setItem(TOKEN_KEY, JSON.stringify(token))
      localStorage.setItem(USER_KEY, JSON.stringify(user))

      this.token = token
      this.user = user
    },

    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    },
  },
})