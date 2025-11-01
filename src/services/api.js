import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export const folderAPI = {
  getAll: () => apiClient.get('/folders'),
  create: (name, isFavorite = false) => apiClient.post('/folders', { name, isFavorite }),
  update: (id, name, isFavorite) => apiClient.put(`/folders/${id}`, { name, isFavorite }),
  delete: (id) => apiClient.delete(`/folders/${id}`),
  toggleFavorite: (id) => apiClient.patch(`/folders/${id}/favorite`),
};

export const fileAPI = {
  getByFolder: (folderId) => apiClient.get(`/files/folder/${folderId}`),
  create: (folderId, name, isFavorite = false) => apiClient.post('/files', { folderId, name, isFavorite }),
  update: (id, name, isFavorite) => apiClient.put(`/files/${id}`, { name, isFavorite }),
  delete: (id) => apiClient.delete(`/files/${id}`),
  toggleFavorite: (id) => apiClient.patch(`/files/${id}/favorite`),
};

// ✅ ADD THIS - Whiteboard API
export const whiteboardAPI = {
  get: (fileId) => apiClient.get(`/whiteboard/file/${fileId}`),
  save: (fileId, canvasData) => 
    apiClient.post(`/whiteboard/file/${fileId}`, {
      canvasData: JSON.stringify(canvasData) // Convert array to string
    }),
};


export default apiClient;
