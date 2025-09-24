import api from './api'
export const listBatches = () => api.get('/batches')
export const createBatch = (payload) => api.post('/batches', payload)
export const updateBatch = (id, payload) => api.put(`/batches/${id}`, payload)
export const getBatch = (id) => api.get(`/batches/${id}`)
