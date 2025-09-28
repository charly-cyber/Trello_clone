import axios from 'axios'
const TOKEN = import.meta.env.VITE_API_TOKEN;
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${TOKEN}`,
  },
})

export default api;
