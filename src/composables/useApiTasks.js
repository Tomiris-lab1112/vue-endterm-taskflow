import { ref, onMounted } from 'vue'
import { getSampleTasks, postSampleTask } from '../actions/todoApi.js'

export function useApiTasks() {
  const items = ref([])
  const loading = ref(false)
  const saving = ref(false)
  const getError = ref('')
  const postError = ref('')
  const savedMessage = ref('')

  async function load() {
    loading.value = true
    getError.value = ''
    try {
      items.value = await getSampleTasks()
    } catch (error) {
      getError.value = error.message || 'Could not load tasks from API'
    } finally {
      loading.value = false
    }
  }

  async function add(title) {
    saving.value = true
    postError.value = ''
    savedMessage.value = ''
    try {
      const result = await postSampleTask(title)
      items.value.unshift({
        id: result.id ?? Date.now(),
        title: result.title || title,
        completed: false,
      })
      savedMessage.value = `POST succeeded: created task with response ID ${result.id ?? 'n/a'}`
      return result
    } catch (error) {
      postError.value = error.message || 'Could not send POST request'
      return null
    } finally {
      saving.value = false
    }
  }

  onMounted(load)

  return {
    items,
    loading,
    saving,
    getError,
    postError,
    savedMessage,
    load,
    add,
  }
}