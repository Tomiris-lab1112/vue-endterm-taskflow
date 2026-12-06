<script setup>
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { message } from 'ant-design-vue'
import { useAuthStore } from '../stores/auth.js'

const form = reactive({
  email: 'student@taskflow.com',
  password: '',
})

const loading = ref(false)
const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

function handleSubmit() {
  loading.value = true
  try {
    auth.login(form.email, form.password)
    message.success('Welcome back!')
    const redirect = route.query.redirect
    const safeRedirect =
      typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')
        ? redirect
        : '/'
    router.replace(safeRedirect)
  } catch (error) {
    message.error(error.message)
  } finally {
    loading.value = false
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

      <div class="login-pill">ENDTERM · Vue Task Planner</div>
      <h1>Welcome back</h1>
      <p class="login-subtitle">Log in to plan your week.</p>

      <a-form :model="form" layout="vertical" @finish="handleSubmit">
        <a-form-item
          name="email"
          label="Email"
          :rules="[{ required: true, type: 'email', message: 'Enter a valid email' }]"
        >
          <a-input v-model:value="form.email" size="large" placeholder="Email" />
        </a-form-item>

        <a-form-item
          name="password"
          label="Password"
          :rules="[{ required: true, message: 'Enter your password' }]"
        >
          <a-input-password v-model:value="form.password" size="large" placeholder="Password" />
        </a-form-item>

        <a-button block type="primary" size="large" html-type="submit" :loading="loading">
          Log in
        </a-button>
      </a-form>

      <div class="demo-credentials">
        <strong>Member: student@taskflow.com / Vue12345!</strong>
        <span>Admin: admin@taskflow.com / Admin123!</span>
      </div>

      <p style="margin-top: 16px">
        New here? <router-link to="/register">Create an account</router-link>
      </p>
      <p class="demo-warning">
        Educational client-side authentication only. Token and demo user are stored in localStorage.
      </p>
    </div>
  </div>
</template>