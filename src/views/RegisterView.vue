<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { useAuthStore } from '../stores/auth.js'

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirm: '',
})

const router = useRouter()
const auth = useAuthStore()

async function validateConfirmPassword(_rule, value) {
  if (!value) {
    return Promise.reject('Confirm your password')
  }
  if (value !== form.password) {
    return Promise.reject('Passwords do not match')
  }
  return Promise.resolve()
}

function handleRegister() {
  try {
    auth.register(form)
    message.success('Account created')
    router.replace('/')
  } catch (error) {
    message.error(error.message)
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-logo">
        <span class="brand-mark">✓</span>
        <span>task<span class="brand-emphasis">flow</span></span>
      </div>

      <h1>Create account</h1>
      <p class="login-subtitle">Registered users get the member role by default.</p>

      <a-form :model="form" layout="vertical" @finish="handleRegister">
        <a-form-item
          label="Name"
          name="name"
          :rules="[{ required: true, min: 2, message: 'Enter at least 2 letters' }]"
        >
          <a-input v-model:value="form.name" size="large" placeholder="Your name" />
        </a-form-item>

        <a-form-item
          label="Email"
          name="email"
          :rules="[{ required: true, type: 'email', message: 'Enter a valid email' }]"
        >
          <a-input v-model:value="form.email" size="large" placeholder="you@example.com" />
        </a-form-item>

        <a-form-item
          label="Password"
          name="password"
          :rules="[{ required: true, min: 8, message: 'Use at least 8 characters' }]"
        >
          <a-input-password v-model:value="form.password" size="large" placeholder="Min. 8 characters" />
        </a-form-item>

        <a-form-item
          label="Confirm password"
          name="confirm"
          :rules="[{ validator: validateConfirmPassword, trigger: 'change' }]"
        >
          <a-input-password v-model:value="form.confirm" size="large" placeholder="Repeat password" />
        </a-form-item>

        <a-button block type="primary" size="large" html-type="submit">
          Register
        </a-button>
      </a-form>

      <p style="margin-top: 16px">
        Already registered? <router-link to="/login">Log in</router-link>
      </p>
      <p class="demo-warning">
        Demo only: registration data is stored locally in this browser. Never use real passwords.
      </p>
    </div>
  </div>
</template>