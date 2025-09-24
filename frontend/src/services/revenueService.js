import api from './api'
export const listRevenues = (params) => api.get('/revenues', { params })
export const createRevenue = (payload) => api.post('/revenues', payload)
export const updateRevenue = (id, payload) => api.put(`/revenues/${id}`, payload)
export const deleteRevenue = (id) => api.delete(`/revenues/${id}`)
