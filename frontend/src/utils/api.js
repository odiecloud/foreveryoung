import axios from 'axios';

const DEFAULT_API_URL = import.meta.env.PROD
  ? 'https://api.iforeveryoungtours.com'
  : 'http://localhost:8787';

let API_URL = import.meta.env.VITE_API_URL || DEFAULT_API_URL;
if (import.meta.env.PROD && API_URL.includes('foreveryoung-env.eba-')) {
  API_URL = 'https://api.iforeveryoungtours.com';
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Tours API
export const toursAPI = {
  getAll: async (status = 'active') => {
    const { data } = await api.get('/api/tours', { params: { status } });
    return data?.items ?? data;
  },
  getFeatured: async () => {
    const { data } = await api.get('/api/tours/featured');
    return data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/api/tours/${id}`);
    return data;
  },
  create: async (tourData) => {
    const { data } = await api.post('/api/tours', tourData);
    return data;
  },
  update: async (id, tourData) => {
    const { data } = await api.put(`/api/tours/${id}`, tourData);
    return data;
  },
  delete: async (id) => {
    const { data } = await api.delete(`/api/tours/${id}`);
    return data;
  },
};

// Countries API
export const countriesAPI = {
  getAll: async (status) => {
    const { data } = await api.get('/api/countries', { params: { status } });
    return data;
  },
  getFeatured: async () => {
    const { data } = await api.get('/api/countries/featured');
    return data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/api/countries/${id}`);
    return data;
  },
};

// Regions API
export const regionsAPI = {
  getAll: async () => {
    const { data } = await api.get('/api/regions');
    return data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/api/regions/${id}`);
    return data;
  },
};

// Users/Auth API
export const authAPI = {
  register: async (userData) => {
    const { data } = await api.post('/api/users/register', userData);
    return data;
  },
  login: async (credentials) => {
    const { data } = await api.post('/api/users/login', credentials);
    if (data.token) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },
};

// Bookings API
export const bookingsAPI = {
  getAll: async () => {
    const { data } = await api.get('/api/bookings');
    return data;
  },
  create: async (bookingData) => {
    const { data } = await api.post('/api/bookings', bookingData);
    return data;
  },
  getUserBookings: async (userId) => {
    const { data } = await api.get(`/api/bookings/user/${userId}`);
    return data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/api/bookings/${id}`);
    return data;
  },
};

export default api;
