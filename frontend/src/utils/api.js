import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to all requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, (error) => {
  return Promise.reject(error)
})

// Handle token expiration and refresh
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ============ AUTH ENDPOINTS ============
export const auth = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  verify: () => apiClient.get('/auth/verify'),
  logout: () => apiClient.post('/auth/logout'),
}

// ============ HOME ENDPOINTS ============
export const home = {
  getHomeData: () => apiClient.get('/home'),
}

// ============ TOURS ENDPOINTS ============
export const tours = {
  getAll: (params) => apiClient.get('/tours', { params }),
  getFeatured: () => apiClient.get('/tours/featured'),
  getById: (id) => apiClient.get(`/tours/${id}`),
  getUpcomingSchedules: () => apiClient.get('/tours/schedule/upcoming'),
}

// ============ COUNTRIES ENDPOINTS ============
export const countries = {
  getAll: (params) => apiClient.get('/countries', { params }),
  getFeatured: () => apiClient.get('/countries/featured'),
  getById: (id) => apiClient.get(`/countries/${id}`),
}

// ============ REGIONS ENDPOINTS ============
export const regions = {
  getAll: () => apiClient.get('/regions'),
  getById: (id) => apiClient.get(`/regions/${id}`),
}

// ============ USERS ENDPOINTS ============
export const users = {
  register: (data) => apiClient.post('/users/register', data),
  login: (data) => apiClient.post('/users/login', data),
  getProfile: () => apiClient.get('/users/profile/me'),
  updateProfile: (data) => apiClient.put('/users/profile/me', data),
  changePassword: (data) => apiClient.post('/users/change-password', data),
  getById: (id) => apiClient.get(`/users/${id}`),
}

// ============ BOOKINGS ENDPOINTS ============
export const bookings = {
  create: (data) => apiClient.post('/bookings', data),
  getAll: () => apiClient.get('/bookings'),
  getById: (id) => apiClient.get(`/bookings/${id}`),
  update: (id, data) => apiClient.put(`/bookings/${id}`, data),
  cancel: (id) => apiClient.delete(`/bookings/${id}`),
}

// ============ ADMIN ENDPOINTS ============
export const admin = {
  // Tours management
  createTour: (data) => apiClient.post('/admin/tours', data),
  updateTour: (id, data) => apiClient.put(`/admin/tours/${id}`, data),
  deleteTour: (id) => apiClient.delete(`/admin/tours/${id}`),
  
  // Schedules management
  createSchedule: (data) => apiClient.post('/admin/schedules', data),
  updateSchedule: (id, data) => apiClient.put(`/admin/schedules/${id}`, data),
  deleteSchedule: (id) => apiClient.delete(`/admin/schedules/${id}`),
  
  // Statistics
  getStatistics: () => apiClient.get('/admin/statistics'),
  
  // Bookings
  getAllBookings: () => apiClient.get('/admin/bookings'),
  
  // Users management
  getAllUsers: () => apiClient.get('/admin/users'),
  getUserById: (id) => apiClient.get(`/admin/users/${id}`),
  updateUserStatus: (id, data) => apiClient.put(`/admin/users/${id}/status`, data),
}

// ============ UTILITY FUNCTIONS ============
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('authToken', token)
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`
  } else {
    localStorage.removeItem('authToken')
    delete apiClient.defaults.headers.common.Authorization
  }
}

export const clearAuthToken = () => {
  localStorage.removeItem('authToken')
  delete apiClient.defaults.headers.common.Authorization
}

export const getAuthToken = () => {
  return localStorage.getItem('authToken')
}

export const isAuthenticated = () => {
  return !!getAuthToken()
}

// ============ LEGACY NAMED EXPORTS (for backwards compatibility) ============
export const getFeaturedTours = () => tours.getFeatured()
export const getFeaturedCountries = () => countries.getFeatured()
export const getTours = (params) => tours.getAll(params)
export const getCountries = (params) => countries.getAll(params)
export const registerUser = (data) => users.register(data)
export const loginUser = (data) => users.login(data)
export const getUserById = (id) => users.getById(id)
export const createBooking = (data) => bookings.create(data)
export const getUserBookings = () => bookings.getAll()
export const getBookingById = (id) => bookings.getById(id)
export const updateBooking = (id, data) => bookings.update(id, data)

export default apiClient

