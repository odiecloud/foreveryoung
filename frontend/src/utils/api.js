import axios from 'axios';

const DEFAULT_API_URL = import.meta.env.PROD
  ? 'https://api.iforeveryoungtours.com'
  : ''; // dev: same origin — Vite proxies /api to the backend (see vite.config.js)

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

// Strip any large base64 blobs from a user object before storing
const sanitizeUserForStorage = (userData) => {
  if (!userData || typeof userData !== 'object') return userData
  const safe = { ...userData }
  // Remove any field that looks like a base64 image (not a plain http URL)
  for (const key of ['profileImage', 'avatar', 'photo', 'image']) {
    if (safe[key] && typeof safe[key] === 'string' && safe[key].length > 500 && !safe[key].startsWith('http')) {
      delete safe[key]
    }
  }
  return safe
}

// Clean up any bloated localStorage keys on startup
const cleanLocalStorage = () => {
  try {
    for (const key of ['fyt_user', 'user']) {
      const raw = localStorage.getItem(key)
      if (!raw) continue
      const parsed = JSON.parse(raw)
      const cleaned = sanitizeUserForStorage(parsed)
      if (JSON.stringify(cleaned) !== raw) {
        localStorage.setItem(key, JSON.stringify(cleaned))
      }
    }
    // If authToken is suspiciously large (>4KB) it's not a JWT — remove it
    const token = localStorage.getItem('authToken')
    if (token && token.length > 4096) {
      localStorage.removeItem('authToken')
    }
  } catch { /* ignore */ }
}
cleanLocalStorage()

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  // Only attach if it looks like a real JWT (3 dot-separated segments, under 4KB)
  if (token && token.length < 4096 && token.split('.').length === 3) {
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
      localStorage.setItem('user', JSON.stringify(sanitizeUserForStorage(data.user)));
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
