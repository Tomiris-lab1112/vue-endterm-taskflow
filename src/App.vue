<script setup>
import { computed, defineAsyncComponent, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  AppstoreOutlined,
  CheckSquareOutlined,
  InfoCircleOutlined,
  PlusOutlined,
  MenuOutlined,
  LogoutOutlined,
  CalendarOutlined,
  FlagOutlined,
  ApiOutlined,
} from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'
import { useTasksStore } from './stores/tasks.js'
import { useAuthStore } from './stores/auth.js'

const TaskForm = defineAsyncComponent(() => import('./components/TaskForm.vue'))

const router = useRouter()
const route = useRoute()
const store = useTasksStore()
const auth = useAuthStore()

const formOpen = ref(false)
const mobileOpen = ref(false)

const pageTitle = computed(() => {
  const titles = {
    tasks: 'My Tasks',
    dashboard: 'Dashboard',
    planner: 'Weekly Planner',
    day: 'Day Details',
    goals: 'Goals',
    api: 'API Playground',
    about: 'About',
  }
  return titles[route.name] || 'Dashboard'
})

function saveNewTask(input) {
  store.addTask(input)
  formOpen.value = false
  message.success('Task created')
  router.push('/tasks')
}

function handleLogout() {
  formOpen.value = false
  mobileOpen.value = false
  auth.logout()
  message.success('Logged out')
  router.replace('/login')
}
</script>

<template>
  <a-config-provider
    :theme="{ token: { colorPrimary: '#6558e8', borderRadius: 10, fontFamily: 'Inter, system-ui, sans-serif' } }"
  >
    <router-view v-if="route.meta.public" />

    <div v-else class="shell">
      <aside class="sidebar" :class="{ 'sidebar-open': mobileOpen }">
        <div class="brand">
          <span class="brand-mark">✓</span>
          <span>
            task<span class="brand-emphasis">flow</span>
            <small>TEAM ENDTERM</small>
          </span>
        </div>

        <div class="menu-label">WORKSPACE</div>
        <nav class="nav-items">
          <router-link to="/" class="nav-item" @click="mobileOpen = false">
            <AppstoreOutlined /> Dashboard
          </router-link>
          <router-link to="/tasks" class="nav-item" @click="mobileOpen = false">
            <CheckSquareOutlined /> My Tasks
            <span class="nav-count">{{ store.pendingTasks }}</span>
          </router-link>
          <router-link to="/planner" class="nav-item" @click="mobileOpen = false">
            <CalendarOutlined /> Weekly Planner
          </router-link>
          <router-link to="/goals" class="nav-item" @click="mobileOpen = false">
            <FlagOutlined /> My Goals
          </router-link>
          <router-link v-if="auth.isAdmin" to="/api" class="nav-item" @click="mobileOpen = false">
            <ApiOutlined /> API Playground
            <a-tag color="purple">Admin</a-tag>
          </router-link>
        </nav>

        <div class="menu-label about-label">GENERAL</div>
        <nav class="nav-items">
          <router-link to="/about" class="nav-item" @click="mobileOpen = false">
            <InfoCircleOutlined /> About project
          </router-link>
        </nav>

        <div class="sidebar-bottom">
          <div class="profile-avatar">{{ auth.user?.name?.[0] || 'U' }}</div>
          <div class="sidebar-user">
            <strong>{{ auth.user?.name || 'User' }} ({{ auth.user?.role || 'member' }})</strong>
            <small>{{ auth.user?.email || '' }}</small>
          </div>
        </div>

        <a-button block class="logout-button" @click="handleLogout">
          <LogoutOutlined /> Log out
        </a-button>
      </aside>

      <div v-if="mobileOpen" class="sidebar-overlay" @click="mobileOpen = false"></div>

      <div class="main-area">
        <header class="topbar">
          <a-button type="text" class="mobile-menu" @click="mobileOpen = !mobileOpen">
            <MenuOutlined />
          </a-button>
          <span class="topbar-crumb">
            Workspace <span>/</span> <strong>{{ pageTitle }}</strong>
          </span>
          <a-button type="primary" class="header-add" @click="formOpen = true">
            <PlusOutlined /> New Task
          </a-button>
        </header>

        <main class="page-body">
          <router-view v-slot="{ Component }">
            <Transition name="page-fade" mode="out-in">
              <component :is="Component" />
            </Transition>
          </router-view>
        </main>
      </div>

      <TaskForm :open="formOpen" @close="formOpen = false" @save="saveNewTask" />
    </div>
  </a-config-provider>
</template>

<style scoped>
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.18s ease;
}
.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
</style>