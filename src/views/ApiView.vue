<script setup>
import { ref } from 'vue'
import { useApiTasks } from '../composables/useApiTasks.js'

const title = ref('Complete endterm project')
const {
  items,
  loading,
  saving,
  getError,
  postError,
  savedMessage,
  load,
  add,
} = useApiTasks()

async function handlePost() {
  if (!title.value.trim()) return
  await add(title.value.trim())
  title.value = ''
}
</script>

<template>
  <section class="endterm-content">
    <div class="endterm-heading">
      <div>
        <p class="eyebrow">ADMIN ONLY · AXIOS GET / POST</p>
        <h1>API Playground</h1>
        <p>Demonstrate async/await, loading and error states with JSONPlaceholder mock API.</p>
      </div>
    </div>

    <a-alert
      type="info"
      show-icon
      message="Public mock API: GET loads sample tasks; POST echoes a new record and adds it to the preview list."
      class="endterm-section"
      style="margin-bottom: 20px"
    />

    <a-card>
      <div class="calendar-toolbar">
        <h3>GET /todos</h3>
        <a-button :loading="loading" @click="load">Reload from API</a-button>
      </div>

      <a-alert
        v-if="getError"
        type="error"
        :message="getError"
        show-icon
        style="margin-bottom: 12px"
      />

      <a-spin :spinning="loading">
        <a-list :data-source="items" bordered>
          <template #renderItem="{ item }">
            <a-list-item>
              <span>{{ item.title }}</span>
              <a-tag :color="item.completed ? 'green' : 'orange'">
                {{ item.completed ? 'Done' : 'Pending' }}
              </a-tag>
            </a-list-item>
          </template>
        </a-list>
      </a-spin>
    </a-card>

    <a-card class="endterm-section">
      <h3>POST /todos</h3>

      <a-form layout="inline" @finish="handlePost">
        <a-form-item>
          <a-input
            v-model:value="title"
            placeholder="New API task title"
            style="min-width: 260px"
          />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" :loading="saving">
            Send POST
          </a-button>
        </a-form-item>
      </a-form>

      <a-alert
        v-if="postError"
        type="error"
        :message="postError"
        show-icon
        class="endterm-section"
      />

      <a-alert
        v-if="savedMessage"
        type="success"
        :message="savedMessage"
        show-icon
        class="endterm-section"
      />
    </a-card>
  </section>
</template>