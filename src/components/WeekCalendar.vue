<script setup>
import { computed } from 'vue'

const props = defineProps({
  days: {
    type: Array,
    required: true
  },
  tasks: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['open-day'])

const taskMap = computed(() => {
  const map = {}

  for (const task of props.tasks) {
    if (!task.dueDate) continue

    if (!map[task.dueDate]) {
      map[task.dueDate] = []
    }

    map[task.dueDate].push(task)
  }

  return map
})
</script>

<template>
  <div class="week-grid">
    <button
      v-for="day in days"
      :key="day.iso"
      type="button"
      class="week-day"
      :class="{ 'week-today': day.isToday }"
      @click="emit('open-day', day.iso)"
    >
      <span class="day-label">
        {{ day.title }}
      </span>

      <strong class="day-number">
        {{ day.day }}
      </strong>

      <small>{{ day.month }}</small>

      <span
        v-for="task in (taskMap[day.iso] || []).slice(0, 3)"
        :key="task.id"
        class="mini-task"
        :class="{ done: task.completed }"
      >
        {{ task.title }}
      </span>

      <span
        v-if="(taskMap[day.iso] || []).length > 3"
        class="more-tasks"
      >
        +{{ taskMap[day.iso].length - 3 }} more
      </span>

      <span
        v-if="!(taskMap[day.iso] || []).length"
        class="empty-day"
      >
        No tasks
      </span>
    </button>
  </div>
</template>
