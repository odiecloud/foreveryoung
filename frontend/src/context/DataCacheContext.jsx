import React, { createContext, useContext, useCallback, useRef } from 'react'
import { useTours, useUsers, useCountries, useRegions, useRecentBlogPosts, useBookings } from '../hooks/useConvex'

export const DataCacheContext = createContext()

// Cache duration in milliseconds
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

export const DataCacheProvider = ({ children }) => {
  const cacheRef = useRef({
    tours: { data: null, timestamp: null },
    users: { data: null, timestamp: null },
    countries: { data: null, timestamp: null },
    regions: { data: null, timestamp: null },
    blogs: { data: null, timestamp: null },
    bookings: { data: null, timestamp: null },
  })

  // Fetch all data on mount to pre-populate cache
  const toursData = useTours('active') ?? []
  const usersData = useUsers() ?? []
  const countriesData = useCountries('active') ?? []
  const regionsData = useRegions('active') ?? []
  const blogsData = useRecentBlogPosts(100) ?? []
  const bookingsData = useBookings() ?? []

  // Update cache whenever data changes
  React.useEffect(() => {
    const now = Date.now()
    if (toursData && toursData.length > 0) {
      cacheRef.current.tours = { data: toursData, timestamp: now }
    }
  }, [toursData])

  React.useEffect(() => {
    const now = Date.now()
    if (usersData && usersData.length > 0) {
      cacheRef.current.users = { data: usersData, timestamp: now }
    }
  }, [usersData])

  React.useEffect(() => {
    const now = Date.now()
    if (countriesData && countriesData.length > 0) {
      cacheRef.current.countries = { data: countriesData, timestamp: now }
    }
  }, [countriesData])

  React.useEffect(() => {
    const now = Date.now()
    if (regionsData && regionsData.length > 0) {
      cacheRef.current.regions = { data: regionsData, timestamp: now }
    }
  }, [regionsData])

  React.useEffect(() => {
    const now = Date.now()
    if (blogsData && blogsData.length > 0) {
      cacheRef.current.blogs = { data: blogsData, timestamp: now }
    }
  }, [blogsData])

  React.useEffect(() => {
    const now = Date.now()
    if (bookingsData && bookingsData.length > 0) {
      cacheRef.current.bookings = { data: bookingsData, timestamp: now }
    }
  }, [bookingsData])

  const getCachedData = useCallback((key) => {
    const cached = cacheRef.current[key]
    if (!cached || !cached.data) return null
    
    const now = Date.now()
    const age = now - cached.timestamp
    
    // Return cached data if still fresh
    if (age < CACHE_DURATION) {
      return cached.data
    }
    
    // Cache expired, return null to trigger fresh fetch
    return null
  }, [])

  const getTours = useCallback(() => {
    const cached = getCachedData('tours')
    return cached || toursData || []
  }, [getCachedData, toursData])

  const getUsers = useCallback(() => {
    const cached = getCachedData('users')
    return cached || usersData || []
  }, [getCachedData, usersData])

  const getCountries = useCallback(() => {
    const cached = getCachedData('countries')
    return cached || countriesData || []
  }, [getCachedData, countriesData])

  const getRegions = useCallback(() => {
    const cached = getCachedData('regions')
    return cached || regionsData || []
  }, [getCachedData, regionsData])

  const getBlogs = useCallback(() => {
    const cached = getCachedData('blogs')
    return cached || blogsData || []
  }, [getCachedData, blogsData])

  const getBookings = useCallback(() => {
    const cached = getCachedData('bookings')
    return cached || bookingsData || []
  }, [getCachedData, bookingsData])

  const value = {
    getTours,
    getUsers,
    getCountries,
    getRegions,
    getBlogs,
    getBookings,
    getCachedData,
  }

  return (
    <DataCacheContext.Provider value={value}>
      {children}
    </DataCacheContext.Provider>
  )
}

export const useDataCache = () => {
  const context = useContext(DataCacheContext)
  if (!context) {
    throw new Error('useDataCache must be used within DataCacheProvider')
  }
  return context
}
