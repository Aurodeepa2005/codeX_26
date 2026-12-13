import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const getStats = () => api.get('/stats').then(r => r.data);
export const getCategories = () => api.get('/categories').then(r => r.data);
export const getStandards = (params) => api.get('/standards', { params }).then(r => r.data);
export const getStandard = (isNo) => api.get(`/standards/${encodeURIComponent(isNo)}`).then(r => r.data);
export const recommend = (query, topK = 15, category) =>
  api.post('/recommend', { query, top_k: topK, category }).then(r => r.data);
export const analyzeTender = (text, topK = 3) =>
  api.post('/analyze-tender', { tender_text: text, top_k_per_item: topK }).then(r => r.data);
export const getSampleQueries = () => api.get('/sample-queries').then(r => r.data);
export const getSampleTender = () => api.get('/sample-tender').then(r => r.data);

export default api;
