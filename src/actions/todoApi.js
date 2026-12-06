import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

export async function getSampleTasks() {
  const { data } = await apiClient.get('/todos', { params: { _limit: 6 } })
  return data
}

export async function postSampleTask(title) {
  const { data } = await apiClient.post('/todos', {
    title,
    completed: false,
    userId: 1,
  })
  return data
}