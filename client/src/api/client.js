import axios from 'axios'

const baseURL = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL
  ? import.meta.env.VITE_API_BASE_URL
  : 'http://localhost:5050'

const api = axios.create({
  baseURL,
  withCredentials: true
})

export default api


