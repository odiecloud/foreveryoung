import { useState, useEffect } from 'react'
import api, { toursAPI, countriesAPI, regionsAPI, authAPI, bookingsAPI } from '../utils/api'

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

// ===== TOURS =====
export const useFeaturedTours = () =>
  useApi(() => toursAPI.getFeatured(), [], { isArray: true })

export const useTours = (status) =>
  useApi(() => toursAPI.getAll(status), [status], { isArray: true })

export const useScopedTours = (scope) => useTours(scope)

export const useTourById = (tourId) =>
  useApi(() => toursAPI.getById(tourId), [tourId], { isArray: false, skip: !isValidId(tourId) })

export const useTourBySlug = (slug) =>
  useApi(() => api.get(`/api/tours/slug/${encodeURIComponent(slug)}`).then(r => r.data), [slug], { isArray: false, skip: !slug })

export const useToursByCountry = (countryId) =>
  useApi(() => api.get(`/api/tours/country/${encodeURIComponent(countryId)}`).then(r => r.data), [countryId], { isArray: true, skip: !countryId || countryId === 'undefined' })

export const useToursByRegion = (regionId) =>
  useApi(() => api.get(`/api/tours/region/${encodeURIComponent(regionId)}`).then(r => r.data), [regionId], { isArray: true, skip: !regionId || regionId === 'undefined' })

export const useToursByDestinationCountry = (countryName) =>
  useApi(() => api.get(`/api/tours/destination/${encodeURIComponent(countryName)}`).then(r => r.data), [countryName], { isArray: true, skip: !countryName })

export const useToursByDestinationCountries = (countryNames) =>
  useApi(() => api.post('/api/tours/destinations', { countryNames }).then(r => r.data), [JSON.stringify(countryNames)], { isArray: true, skip: !countryNames || countryNames.length === 0 })

export const useToursByRegionWithFallback = (regionId, countryNames) => {
  const byRegion = useToursByRegion(regionId)
  const byCountries = useToursByDestinationCountries(countryNames)
  if (regionId && byRegion === undefined) return undefined
  if (byRegion && byRegion.length > 0) return byRegion
  return byCountries
}

export const useCreateTour = () => async (tourData) => toursAPI.create(tourData)
export const useUpdateTour = () => async (id, tourData) => toursAPI.update(id, tourData)
export const useDeleteTour = () => async (id) => toursAPI.delete(id)

// ===== COUNTRIES =====
export const useFeaturedCountries = () =>
  useApi(() => countriesAPI.getFeatured(), [], { isArray: true })

export const useCountries = (status = 'active') =>
  useApi(() => countriesAPI.getAll(status), [status], { isArray: true })

export const useCountryById = (countryId) =>
  useApi(() => countriesAPI.getById(countryId), [countryId], { isArray: false, skip: !countryId })

export const useCountryBySlug = (slug) =>
  useApi(() => api.get(`/api/countries/slug/${encodeURIComponent(slug)}`).then(r => r.data), [slug], { isArray: false, skip: !slug || slug === 'undefined' })

export const useCountriesByRegion = (regionId) =>
  useApi(() => api.get(`/api/countries/region/${encodeURIComponent(regionId)}`).then(r => r.data), [regionId], { isArray: true, skip: !regionId || regionId === 'undefined' })

// ===== REGIONS =====
export const useRegions = (status = 'active') =>
  useApi(() => regionsAPI.getAll(), [status], { isArray: true })

export const useRegionById = (regionId) =>
  useApi(() => regionsAPI.getById(regionId), [regionId], { isArray: false, skip: !regionId })

export const useRegionBySlug = (slug) =>
  useApi(() => api.get(`/api/regions/slug/${encodeURIComponent(slug)}`).then(r => r.data), [slug], { isArray: false, skip: !slug || slug === 'undefined' })

export const useRegionsWithCountries = (status = 'active') =>
  useApi(() => api.get('/api/regions/with-countries').then(r => r.data), [], { isArray: true })

export const useFeaturedRegions = () =>
  useApi(() => api.get('/api/regions/featured').then(r => r.data), [], { isArray: true })

// Admin pages call these with a single payload object ({ id, ...fields }) while
// other pages pass (id, data) — accept both forms.
const splitIdAndPayload = (id, data) => {
  if (data !== undefined) return { id, data }
  if (id && typeof id === 'object' && id !== null) {
    const { id: realId, ...rest } = id
    return { id: realId, data: rest }
  }
  return { id, data: {} }
}

export const useCreateRegion = () => async (data) => api.post('/api/regions', data).then(r => r.data)
export const useUpdateRegion = () => async (id, data) => {
  const { id: realId, data: payload } = splitIdAndPayload(id, data)
  return api.put(`/api/regions/${encodeURIComponent(realId)}`, payload).then(r => r.data)
}
export const useDeleteRegion = () => async (id) => {
  const { id: realId } = splitIdAndPayload(id)
  return api.delete(`/api/regions/${encodeURIComponent(realId)}`).then(r => r.data)
}

export const useCreateCountry = () => async (data) => api.post('/api/countries', data).then(r => r.data)
export const useUpdateCountry = () => async (id, data) => {
  const { id: realId, data: payload } = splitIdAndPayload(id, data)
  return api.put(`/api/countries/${encodeURIComponent(realId)}`, payload).then(r => r.data)
}
export const useDeleteCountry = () => async (id) => {
  const { id: realId } = splitIdAndPayload(id)
  return api.delete(`/api/countries/${encodeURIComponent(realId)}`).then(r => r.data)
}

// ===== BOOKINGS =====
export const useBookings = (status) =>
  useApi(() => bookingsAPI.getAll(status), [status], { isArray: true })

export const useBookingById = (bookingId) =>
  useApi(() => bookingsAPI.getById(bookingId), [bookingId], { isArray: false, skip: !bookingId })

export const useUserBookings = (userId) => {
  if (!userId || userId === 'undefined' || userId === 'null') return []
  return useApi(() => api.get(`/api/bookings/user/${encodeURIComponent(userId)}`).then(r => r.data), [userId], { isArray: true }) ?? []
}

export const useAdvisorBookings = (advisorId) => {
  if (!advisorId || advisorId === 'undefined') return []
  return useApi(() => api.get(`/api/bookings/advisor/${encodeURIComponent(advisorId)}`).then(r => r.data), [advisorId], { isArray: true }) ?? []
}

export const useCreateBooking = () => async (bookingData) => bookingsAPI.create(bookingData)
export const useUpdateBooking = () => async (id, updates) => api.put(`/api/bookings/${encodeURIComponent(id)}`, updates).then(r => r.data)
export const useCancelBooking = () => async (id, body) => api.post(`/api/bookings/${encodeURIComponent(id)}/cancel`, body).then(r => r.data)

// ===== USERS =====
export const useUserByEmail = (email) =>
  useApi(() => api.get(`/api/users/email/${encodeURIComponent(email)}`).then(r => r.data), [email], { isArray: false, skip: !email })

export const useUserById = (userId) =>
  useApi(() => api.get(`/api/users/${encodeURIComponent(userId)}`).then(r => r.data), [userId], { isArray: false, skip: !userId })

export const useUsers = (role = undefined, status = undefined) =>
  useApi(() => api.get('/api/users', { params: { role, status } }).then(r => r.data), [role, status], { isArray: true }) ?? []

export const useAdvisors = () => useUsers('advisor')

export const useCreateUser = () => async (data) => api.post('/api/users', data).then(r => r.data)
export const useUpdateUser = () => async (id, data) => {
  const { id: realId, data: payload } = splitIdAndPayload(id, data)
  return api.put(`/api/users/${encodeURIComponent(realId)}`, payload).then(r => r.data)
}
export const useDeleteUser = () => async (id) => {
  const { id: realId } = splitIdAndPayload(id)
  return api.delete(`/api/users/${encodeURIComponent(realId)}`).then(r => r.data)
}

export const useRegister = () => async (data) => authAPI.register(data)
export const useLogin = () => async (creds) => authAPI.login(creds)
export const useLoginMutation = () => async (creds) => authAPI.login(creds)
export const useGetCurrentUser = (userId) => useUserById(userId)
export const useChangePassword = () => async () => { throw new Error('Not implemented') }
export const useRehashPasswords = () => async () => { throw new Error('Not implemented') }

// ===== SYSTEM SETTINGS =====
export const useRecommendedTourId = () =>
  useApi(() => api.get('/api/system-settings/recommended-tour').then(r => r.data), [], { isArray: false })

export const useCreateSubscriptionLead = () => async (data) => api.post('/api/subscription-leads', data).then(r => r.data)
export const useSubscriptionLeads = () =>
  useApi(() => api.get('/api/subscription-leads').then(r => r.data), [], { isArray: true })

export const useSetRecommendedTour = () => async (tourId) => {
  // Admin page passes { tourId: '...' } — normalize to a bare id (or null to clear)
  const id = tourId && typeof tourId === 'object' && tourId !== null ? tourId.tourId : tourId
  return api.post('/api/system-settings/recommended-tour', { tourId: id ?? null }).then(r => r.data)
}

// ===== REVIEWS =====
export const useTourReviews = (tourId, status) => []
export const useAllReviews = (status) => []
export const useCreateReview = () => async () => { throw new Error('Not implemented') }
export const useUpdateReviewStatus = () => async () => { throw new Error('Not implemented') }
export const useDeleteReview = () => async () => { throw new Error('Not implemented') }

// ===== NOTIFICATIONS =====
export const useNotifications = (userId) => {
  if (!userId || userId === 'undefined') return []
  return useApi(() => api.get(`/api/notifications/user/${encodeURIComponent(userId)}`).then(r => r.data), [userId], { isArray: true }) ?? []
}

// ===== CONTACT =====
export const useCreateContactMessage = () => async (data) => api.post('/api/contact-messages', data).then(r => r.data)

// ===== BLOG (placeholders — implement when blog backend is ready) =====
export const useFeaturedBlogPosts = () => []
export const useRecentBlogPosts = (limit = 10) => []
export const useBlogPostById = (postId) => null
export const useBlogPostBySlug = (slug) => null
export const useBlogPostsByCategory = (categoryId, limit = 20) => []
export const useCreateBlogPost = () => async () => { throw new Error('Not implemented') }
export const useUpdateBlogPost = () => async () => { throw new Error('Not implemented') }
export const useIncrementBlogViews = () => async () => {}
export const useIncrementBlogLikes = () => async () => {}

// ===== STORE (placeholders) =====
export const useFeaturedStoreProducts = () => []
export const useStoreProductsOnSale = () => []
export const useStoreProductById = (productId) => null
export const useStoreProductBySlug = (slug) => null
export const useStoreProductsByCategory = (categoryId, limit = 20) => []
export const useStoreProducts = () =>
  useApi(() => api.get('/api/store/products').then(r => r.data), [], { isArray: true })

export const useCreateStoreProduct = () => async (data) => api.post('/api/store/products', data).then(r => r.data)
export const useUpdateStoreProduct = () => async (id, data) => {
  const { id: realId, data: payload } = splitIdAndPayload(id, data)
  return api.put(`/api/store/products/${encodeURIComponent(realId)}`, payload).then(r => r.data)
}
export const useDeleteStoreProduct = () => async (id) => {
  const { id: realId } = splitIdAndPayload(id)
  return api.delete(`/api/store/products/${encodeURIComponent(realId)}`).then(r => r.data)
}

// ===== BACKFILL (no-op — was Convex-specific, not needed with Node backend) =====
export const useBackfillTourLinks = () => async () => {}
