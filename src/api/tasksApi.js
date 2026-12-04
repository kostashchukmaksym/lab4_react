import axios from 'axios'

const client = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

const REMOTE_ID_LIMIT = 200

export async function fetchTasks() {
  const res = await client.get('/todos', { params: { _limit: 8 } })
  return res.data.map(({ id, title, completed }) => ({ id, title, completed }))
}

export async function createTask(title) {
  await client.post('/todos', { title, completed: false, userId: 1 })
  return { id: Date.now(), title, completed: false }
}

export async function updateTask(task) {
  if (task.id > REMOTE_ID_LIMIT) {
    return task
  }
  await client.put(`/todos/${task.id}`, task)
  return task
}

export async function deleteTask(id) {
  if (id > REMOTE_ID_LIMIT) {
    return
  }
  await client.delete(`/todos/${id}`)
}
