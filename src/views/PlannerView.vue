<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCalendar, toISO } from '../composables/useCalendar.js'
import { useTasksStore } from '../stores/tasks.js'
import { useGoalsStore } from '../stores/goals.js'
import WeekCalendar from '../components/WeekCalendar.vue'

const store = useTasksStore()
const goals = useGoalsStore()
const router = useRouter()

const {
  days,
  title,
  shift,
  jumpTo,
  visibleMonth
} = useCalendar()

const months = Array.from({ length: 4 }, (_, i) => {
  const today = new Date()

  const date = new Date(
    today.getFullYear(),
    today.getMonth() + i,
    1
  )

  return {
    key: toISO(date),
    label: date.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    })
  }
})

const selectedMonthKey = computed(() => {
  return days.value[0]?.iso.slice(0, 7) || ''
})

const monthlyGoal = computed(() => {
  return (
    goals.goals[selectedMonthKey.value] ||
    'No goal for this month yet.'
  )
})

function openDay(iso) {
  router.push({
    name: 'day',
    params: {
      date: iso
    }
  })
}

function goToToday() {
  jumpTo(toISO(new Date()))
}
</script>

<template>
  <section class="endterm-content">
    <div class="endterm-heading">
      <div>
        <p class="eyebrow">WEEKLY CALENDAR</p>
        <h1>Weekly Planner</h1>
        <p>Open any day to view and manage its tasks.</p>
      </div>

      <a-button @click="goToToday">
        Today
      </a-button>
    </div>

    <a-card>
      <div class="calendar-toolbar">
        <a-button @click="shift(-1)">
          ← Previous Week
        </a-button>

        <h2>{{ title }}</h2>

        <a-button @click="shift(1)">
          Next Week →
        </a-button>
      </div>

      <WeekCalendar
        :days="days"
        :tasks="store.tasks"
        @open-day="openDay"
      />
    </a-card>

    <a-card class="endterm-section">
      <h3>Jump to a month (at least 3 months)</h3>

      <div class="month-links">
        <a-button
          v-for="month in months"
          :key="month.key"
          @click="jumpTo(month.key)"
        >
          {{ month.label }}
        </a-button>
      </div>
    </a-card>

    <a-card class="endterm-section">
      <h3>Monthly goal · {{ visibleMonth }}</h3>

      <p>{{ monthlyGoal }}</p>

      <router-link to="/goals">
        Set Goals →
      </router-link>
    </a-card>
  </section>
</template>
