import { computed, ref, watch } from 'vue'

export function toISO(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function parseDate(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day, 12)
}

function startOfWeek(date) {
  const result = new Date(date)
  const weekday = (result.getDay() + 6) % 7

  result.setDate(result.getDate() - weekday)
  return result
}

function dayNumber(date) {
  return Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  ) / 86400000
}

export function useCalendar() {
  const today = new Date()
  const selected = ref(toISO(today))
  const weekOffset = ref(0)

  const currentWeekStart = startOfWeek(
    new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      12
    )
  )

  const weekStart = computed(() => {
    const date = new Date(currentWeekStart)
    date.setDate(date.getDate() + weekOffset.value * 7)
    return date
  })

  const days = computed(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(weekStart.value)
      date.setDate(date.getDate() + index)

      return {
        iso: toISO(date),
        title: date.toLocaleDateString('en-US', {
          weekday: 'short'
        }),
        day: date.getDate(),
        month: date.toLocaleDateString('en-US', {
          month: 'short'
        }),
        isToday: toISO(date) === toISO(new Date())
      }
    })
  })

  const title = computed(() => {
    const first = days.value[0]
    const last = days.value[6]

    return `${first.month} ${first.day} – ${last.month} ${last.day}, ${weekStart.value.getFullYear()}`
  })

  const visibleMonth = computed(() => {
    return weekStart.value.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    })
  })

  function shift(offset) {
    weekOffset.value += offset
  }

  function jumpTo(iso) {
    const target = parseDate(iso)
    const targetWeekStart = startOfWeek(target)

    const difference =
      dayNumber(targetWeekStart) - dayNumber(currentWeekStart)

    weekOffset.value = difference / 7
    selected.value = iso
  }

  watch(
    weekOffset,
    () => {
      selected.value = days.value[0].iso
    },
    { flush: 'sync' }
  )

  return {
    selected,
    weekOffset,
    days,
    weekStart,
    title,
    visibleMonth,
    shift,
    jumpTo
  }
}
