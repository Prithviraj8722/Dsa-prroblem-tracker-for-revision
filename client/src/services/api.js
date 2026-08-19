import axios from 'axios';

const API = axios.create({
  baseURL: '/api/problems',
  headers: { 'Content-Type': 'application/json' }
});

export const getDashboard = () => API.get('/dashboard');
export const getProblems = (params = {}) => API.get('/', { params });
export const getProblemById = (id) => API.get(`/${id}`);
export const createProblem = (data) => API.post('/', data);
export const markRevision = (id, revisionNumber) => API.post(`/${id}/revise`, { revisionNumber });
export const deleteProblem = (id) => API.delete(`/${id}`);
export const seedSampleData = () => API.post('/seed-sample');
export const getExcelExportUrl = () => '/api/problems/export';

export default API;
