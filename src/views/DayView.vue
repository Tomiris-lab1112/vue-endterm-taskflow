<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { useTasksStore } from '../stores/tasks.js'
import TaskCard from '../components/TaskCard.vue'
import TaskForm from '../components/TaskForm.vue'

const route = useRoute()
const router = useRouter()
const store = useTasksStore()

const day = computed(() => String(route.params.date || ''))

const valid = computed(() => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day.value)) {
    return false
  }

  const [year, month, date] = day.value.split('-').map(Number)
  const parsed = new Date(0)
  parsed.setFullYear(year, month - 1, date)
  parsed.setHours(12, 0, 0, 0)

  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === date
  )
})

const tasks = computed(() => {
  return store.tasks.filter(task => task.dueDate === day.value)
})

const editing = ref(null)
const open = ref(false)

function add() {
  editing.value = null
  open.value = true
}

function edit(task) {
  editing.value = task
  open.value = true
}

function save(input) {
  const data = {
    ...input,
    dueDate: day.value
  }

  if (editing.value) {
    store.updateTask(editing.value.id, data)
  } else {
    store.addTask(data)
  }

  open.value = false
  editing.value = null
  message.success('Task saved successfully')
}

function close() {
  open.value = false
  editing.value = null
}
</script>

<template>
  <section class="endterm-content">
    <a-button @click="router.push('/planner')">
      ← Back to weekly calendar
    </a-button>

    <template v-if="valid">
      <div class="endterm-heading">
        <div>
          <p class="eyebrow">DAILY TASKS</p>
          <h1>{{ day }}</h1>
          <p>{{ tasks.length }} task(s) scheduled for this day</p>
        </div>

        <a-button type="primary" @click="add">
          + Add task
        </a-button>
      </div>

      <div v-if="tasks.length" class="day-task-list">
        <TaskCard
          v-for="task in tasks"
          :key="task.id"
          :task="task"
          @toggle="store.toggleTask(task.id)"
          @edit="edit(task)"
          @delete="store.deleteTask(task.id)"
        />
      </div>

      <a-empty
        v-else
        description="No tasks on this day"
      />

      <TaskForm
        :open="open"
        :task="editing"
        @save="save"
        @close="close"
      />
    </template>

    <a-result
      v-else
      status="404"
      title="Invalid date"
      sub-title="Please enter a valid date"
    >
      <template #extra>
        <a-button @click="router.push('/planner')">
          Back to planner
        </a-button>
      </template>
    </a-result>
  </section>
</template>
