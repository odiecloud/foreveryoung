import { useState, useEffect } from 'react'
import api, { toursAPI, countriesAPI, regionsAPI, authAPI, bookingsAPI } from '../utils/api'

// Generic hook to call an async function and provide loading/empty semantics
const useApi = (fnGetter, deps = [], opts = { isArray: true, skip: false }) => {
  const [data, setData] = useState(opts.skip ? (opts.isArray ? [] : null) : undefined)

  useEffect(() => {
    let mounted = true
    if (opts.skip) {
      setData(opts.isArray ? [] : null)
      return () => { mounted = false }
    }
    setData(undefined)
    ;(async () => {
      try {
        const fn = typeof fnGetter === 'function' ? fnGetter : () => fnGetter
        const res = await fn()
      if (!mounted) return
      const normalized = opts.isArray
        ? (Array.isArray(res) ? res : Array.isArray(res?.items) ? res.items : [])
        : res ?? null
      setData(normalized)
    } catch (e) {
      console.error(e)
      if (!mounted) return
      setData(opts.isArray ? [] : null)
    }
    })()
    return () => { mounted = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return data
}

const isValidId = (id) => typeof id === 'string' && id.length > 5

// ===== TOURS HOOKS =====
export const useFeaturedTours = () => {
  return useApi(() => toursAPI.getFeatured(), [], { isArray: true })
}

export const useTours = (status) => {
  return useApi(() => toursAPI.getAll(status), [status], { isArray: true })
}

// Backwards-compatible alias expected by some components
export const useScopedTours = (scope) => {
  return useTours(scope)
}

export const useTourById = (tourId) => {
  return useApi(() => toursAPI.getById(tourId), [tourId], { isArray: false, skip: !isValidId(tourId) })
}

export const useTourBySlug = (slug) => {
  return useApi(() => api.get(`/api/tours/slug/${encodeURIComponent(slug)}`).then(r => r.data), [slug], { isArray: false, skip: !slug })
}

export const useCountryBySlug = (slug) => {
  return useApi(() => api.get(`/api/countries/slug/${encodeURIComponent(slug)}`).then(r => r.data), [slug], { isArray: false, skip: !slug || slug === 'undefined' })
}

export const useRegionBySlug = (slug) => {
  return useApi(() => api.get(`/api/regions/slug/${encodeURIComponent(slug)}`).then(r => r.data), [slug], { isArray: false, skip: !slug || slug === 'undefined' })
}

export const useToursByCountry = (countryId) => {
  return useApi(() => api.get(`/api/tours/country/${encodeURIComponent(countryId)}`).then(r => r.data), [countryId], { isArray: true, skip: !countryId || countryId === 'undefined' })
}

export const useToursByRegion = (regionId) => {
  return useApi(() => api.get(`/api/tours/region/${encodeURIComponent(regionId)}`).then(r => r.data), [regionId], { isArray: true, skip: !regionId || regionId === 'undefined' })
}

export const useToursByDestinationCountry = (countryName) => {
  return useApi(() => api.get(`/api/tours/destination/${encodeURIComponent(countryName)}`).then(r => r.data), [countryName], { isArray: true, skip: !countryName })
}

export const useToursByDestinationCountries = (countryNames) => {
  return useApi(() => api.post(`/api/tours/destinations`, { countryNames }).then(r => r.data), [JSON.stringify(countryNames)], { isArray: true, skip: !countryNames || countryNames.length === 0 })
}

export const useToursByRegionWithFallback = (regionId, countryNames) => {
  const byRegion = useToursByRegion(regionId)
  const byCountries = useToursByDestinationCountries(countryNames)
  if (regionId && byRegion === undefined) return undefined
  if (byRegion && byRegion.length > 0) return byRegion
  return byCountries
}

export const getSubdomainSlug = () => {
  if (typeof window === 'undefined') return null
  const host = window.location.hostname
  if (!host) return null
  if (host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return null
  const parts = host.split('.').filter(Boolean)
  if (parts.length < 3) return null
  const sub = parts[0]
  if (!sub || sub === 'www') return null
  return sub
}

export const useCreateTour = () => {
  return async (tourData) => toursAPI.create(tourData)
}

export const useUpdateTour = () => {
  return async (id, tourData) => toursAPI.update(id, tourData)
}

export const useDeleteTour = () => {
  return async (id) => toursAPI.delete(id)
}

// ===== COUNTRIES HOOKS =====
export const useFeaturedCountries = () => {
  return useApi(() => countriesAPI.getFeatured(), [], { isArray: true })
}

export const useCountries = (status = 'active') => {
  return useApi(() => countriesAPI.getAll(status), [status], { isArray: true })
}

export const useCountryById = (countryId) => {
  return useApi(() => countriesAPI.getById(countryId), [countryId], { isArray: false, skip: !countryId })
}

export const useCountriesByRegion = (regionId) => {
  return useApi(() => api.get(`/api/countries/region/${encodeURIComponent(regionId)}`).then(r => r.data), [regionId], { isArray: true, skip: !regionId || regionId === 'undefined' })
}

// ===== REGIONS HOOKS =====
export const useFeaturedRegions = () => {
  return useApi(() => regionsAPI.getFeatured(), [], { isArray: true })
}

export const useRegions = (status = 'active') => {
  return useApi(() => regionsAPI.getAll(), [status], { isArray: true })
}

export const useRegionById = (regionId) => {
  return useApi(() => regionsAPI.getById(regionId), [regionId], { isArray: false, skip: !regionId })
}

export const useRegionsWithCountries = (status = 'active') => {
  return useApi(() => api.get(`/api/regions/with-countries`).then(r => r.data), [], { isArray: true })
}

// Countries CRUD
export const useCreateCountry = () => {
  return async (data) => api.post('/api/countries', data).then(r => r.data)
}

export const useUpdateCountry = () => {
  return async (id, data) => api.put(`/api/countries/${encodeURIComponent(id)}`, data).then(r => r.data)
}

export const useDeleteCountry = () => {
  return async (id) => api.delete(`/api/countries/${encodeURIComponent(id)}`).then(r => r.data)
}

// Regions CRUD
export const useCreateRegion = () => {
  return async (data) => api.post('/api/regions', data).then(r => r.data)
}

export const useUpdateRegion = () => {
  return async (id, data) => api.put(`/api/regions/${encodeURIComponent(id)}`, data).then(r => r.data)
}

export const useDeleteRegion = () => {
  return async (id) => api.delete(`/api/regions/${encodeURIComponent(id)}`).then(r => r.data)
}

// System settings / subscription leads
export const useRecommendedTourId = () => {
  return useApi(() => api.get('/api/system-settings/recommended-tour').then(r => r.data), [], { isArray: false })
}

export const useCreateSubscriptionLead = () => {
  return async (data) => api.post('/api/subscription-leads', data).then(r => r.data)
}

export const useSubscriptionLeads = () => {
  return useApi(() => api.get('/api/subscription-leads').then(r => r.data), [], { isArray: true })
}

export const useSetRecommendedTour = () => {
  return async (tourId) => api.post('/api/system-settings/recommended-tour', { tourId }).then(r => r.data)
}

// ===== BOOKINGS HOOKS =====
export const useBookings = (status) => {
  return useApi(() => bookingsAPI.getAll(status), [status], { isArray: true })
}

export const useBookingById = (bookingId) => {
  return useApi(() => bookingsAPI.getById(bookingId), [bookingId], { isArray: false, skip: !bookingId })
}

export const useUserBookings = (userId) => {
  if (!userId || userId === 'undefined' || userId === 'null') return []
  return useApi(() => api.get(`/api/bookings/user/${encodeURIComponent(userId)}`).then(r => r.data), [userId], { isArray: true }) ?? []
}

export const useAdvisorBookings = (advisorId) => {
  if (!advisorId || advisorId === 'undefined') return []
  return useApi(() => api.get(`/api/bookings/advisor/${encodeURIComponent(advisorId)}`).then(r => r.data), [advisorId], { isArray: true }) ?? []
}

export const useCreateBooking = () => {
  return async (bookingData) => bookingsAPI.create(bookingData)
}

export const useUpdateBooking = () => {
  return async (id, updates) => api.put(`/api/bookings/${encodeURIComponent(id)}`, updates).then(r => r.data)
}

export const useCancelBooking = () => {
  return async (id, body) => api.post(`/api/bookings/${encodeURIComponent(id)}/cancel`, body).then(r => r.data)
}

// ===== BLOG HOOKS (placeholders) =====
export const useFeaturedBlogPosts = () => { return [] }
export const useRecentBlogPosts = (limit = 10) => { return [] }
export const useBlogPostById = (postId) => { return null }
export const useBlogPostBySlug = (slug) => { return null }
export const useBlogPostsByCategory = (categoryId, limit = 20) => { return [] }
export const useCreateBlogPost = () => { return async () => { throw new Error('Not implemented') } }
export const useUpdateBlogPost = () => { return async () => { throw new Error('Not implemented') } }
export const useIncrementBlogViews = () => { return async () => {} }
export const useIncrementBlogLikes = () => { return async () => {} }

// ===== STORE HOOKS (placeholders) =====
export const useFeaturedStoreProducts = () => { return [] }
export const useStoreProductsOnSale = () => { return [] }
export const useStoreProductById = (productId) => { return null }
export const useStoreProductBySlug = (slug) => { return null }
export const useStoreProductsByCategory = (categoryId, limit = 20) => { return [] }
export const useStoreProducts = () => {
  return useApi(() => api.get('/api/store/products').then(r => r.data), [], { isArray: true })
}

export const useCreateStoreProduct = () => { return async (data) => api.post('/api/store/products', data).then(r => r.data) }
export const useUpdateStoreProduct = () => { return async (id, data) => api.put(`/api/store/products/${encodeURIComponent(id)}`, data).then(r => r.data) }
export const useDeleteStoreProduct = () => { return async (id) => api.delete(`/api/store/products/${encodeURIComponent(id)}`).then(r => r.data) }

// ===== USERS HOOKS =====
export const useUserByEmail = (email) => {
  return useApi(() => api.get(`/api/users/email/${encodeURIComponent(email)}`).then(r => r.data), [email], { isArray: false, skip: !email })
}

export const useUserById = (userId) => {
  return useApi(() => api.get(`/api/users/${encodeURIComponent(userId)}`).then(r => r.data), [userId], { isArray: false, skip: !userId })
}

export const useUsers = (role = undefined, status = undefined) => {
  return useApi(() => api.get('/api/users', { params: { role, status } }).then(r => r.data), [role, status], { isArray: true }) ?? []
}

export const useAdvisors = () => { return useUsers('advisor') }

export const useCreateUser = () => { return async (data) => api.post('/api/users', data).then(r=>r.data) }
export const useUpdateUser = () => { return async (id, data) => api.put(`/api/users/${encodeURIComponent(id)}`, data).then(r=>r.data) }
export const useDeleteUser = () => { return async (id) => api.delete(`/api/users/${encodeURIComponent(id)}`).then(r=>r.data) }

export const useChangePassword = () => { return async () => { throw new Error('Not implemented') } }
export const useRehashPasswords = () => { return async () => { throw new Error('Not implemented') } }

export const useRegister = () => { return async (data) => authAPI.register(data) }
export const useLogin = () => { return async (creds) => authAPI.login(creds) }
export const useLoginMutation = () => { return async (creds) => authAPI.login(creds) }
export const useGetCurrentUser = (userId) => { return useUserById(userId) }

// ===== REVIEWS / NOTIFICATIONS / CONTACT =====
export const useTourReviews = (tourId, status) => { return [] }
export const useAllReviews = (status) => { return [] }
export const useCreateReview = () => { return async () => { throw new Error('Not implemented') } }
export const useUpdateReviewStatus = () => { return async () => { throw new Error('Not implemented') } }
export const useDeleteReview = () => { return async () => { throw new Error('Not implemented') } }

export const useNotifications = (userId) => {
  if (!userId || userId === 'undefined') return []
  return useApi(() => api.get(`/api/notifications/user/${encodeURIComponent(userId)}`).then(r => r.data), [userId], { isArray: true }) ?? []
}

export const useBackfillTourLinks = () => { return async () => { throw new Error('Not implemented') } }

export const useCreateContactMessage = () => { return async (data) => api.post('/api/contact-messages', data).then(r=>r.data) }
