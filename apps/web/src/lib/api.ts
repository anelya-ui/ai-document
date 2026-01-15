import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor для добавления токена
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API methods
export const authApi = {
  login: (username: string, password: string) =>
    api.post('/auth/login', { username, password }),
  logout: () => api.post('/auth/logout'),
  refresh: (refreshToken: string) =>
    api.post('/auth/refresh', { refreshToken }),
};

export const documentsApi = {
  getAll: (params?: any) => api.get('/documents', { params }),
  getById: (id: string) => api.get(`/documents/${id}`),
  create: (data: any) => api.post('/documents', data),
  update: (id: string, data: any) => api.put(`/documents/${id}`, data),
  delete: (id: string) => api.delete(`/documents/${id}`),
  upload: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  sign: (id: string) => api.post(`/documents/${id}/sign`),
};

export const workflowApi = {
  start: (data: any) => api.post('/workflow/start', data),
  approve: (taskId: string, data?: any) =>
    api.post(`/workflow/approve/${taskId}`, data),
  reject: (taskId: string, data: any) =>
    api.post(`/workflow/reject/${taskId}`, data),
  getMyTasks: () => api.get('/workflow/tasks/my'),
  getStatus: (documentId: string) =>
    api.get(`/workflow/status/${documentId}`),
};

export const ragApi = {
  query: (query: string) => api.post('/rag/query', { query }),
  summarize: (documentId: string) => api.post('/rag/summarize', { documentId }),
  compare: (documentIds: string[]) =>
    api.post('/rag/compare', { documentIds }),
};
