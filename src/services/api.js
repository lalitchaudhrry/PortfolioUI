import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

export const getAllProjects = () => api.get('/api/projects').then((res) => res.data)

export const getFeaturedProjects = () =>
  api.get('/api/projects', { params: { featuredOnly: true } }).then((res) => res.data)

export const getProjectBySlug = (slug) =>
  api.get(`/api/projects/${slug}`).then((res) => res.data)

export const getSkillsGrouped = () =>
  api.get('/api/skills/grouped').then((res) => res.data)

export const submitContactForm = (payload) =>
  api.post('/api/contact', payload).then((res) => res.data)

export default api