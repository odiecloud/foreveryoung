import React, { createContext, useState, useEffect, useCallback, useRef } from 'react'

export const AuthContext = createContext()

const sanitizeUser = (userData) => {
  if (!userData || typeof userData !== 'object') return userData
  const safe = { ...userData }
  for (const key of ['profileImage', 'avatar', 'photo', 'image']) {
    const val = safe[key]
    if (val && typeof val === 'string' && val.length > 500 && !val.startsWith('http')) {
      delete safe[key]
    }
  }
  return safe
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const initializingRef = useRef(false)

  // Initialize user from localStorage on first mount
  useEffect(() => {
    // Prevent multiple initialization attempts
    if (initializingRef.current) return
    initializingRef.current = true

    const userDataStr = localStorage.getItem('fyt_user')
    const userId = localStorage.getItem('fyt_userId')
    
    if (userDataStr && userId) {
      try {
        const userData = JSON.parse(userDataStr)
        // Ensure user data is valid
        if (userData && userData._id) {
          const cleanData = sanitizeUser(userData)
          if (JSON.stringify(cleanData) !== userDataStr) {
            localStorage.setItem('fyt_user', JSON.stringify(cleanData))
          }
          setUser(cleanData)
          setError(null)
        } else {
          localStorage.removeItem('fyt_user')
          localStorage.removeItem('fyt_userId')
        }
      } catch (err) {
        console.error('Error parsing user data:', err)
        localStorage.removeItem('fyt_user')
        localStorage.removeItem('fyt_userId')
      }
    }
  }, [])

  const login = useCallback(async (email, password) => {
    try {
      setLoading(true)
      setError(null)
      return true
    } catch (err) {
      const errorMessage = err.message || 'Login failed'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [])

  const register = useCallback(async (userData) => {
    try {
      setLoading(true)
      setError(null)
      
      // Validate userData
      if (!userData || !userData.id) {
        throw new Error('Invalid user data')
      }
      
      const cleanData = sanitizeUser(userData)
      setUser(cleanData)
      localStorage.setItem('fyt_user', JSON.stringify(cleanData))
      localStorage.setItem('fyt_userId', cleanData.id || cleanData._id)
      
      return userData
    } catch (err) {
      const errorMessage = err.message || 'Registration failed'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setError(null)
    localStorage.removeItem('fyt_user')
    localStorage.removeItem('fyt_userId')
    // Redirect to home immediately
    window.location.href = '/'
  }, [])

  const loginUser = useCallback((userData) => {
    if (!userData || !userData._id) {
      console.error('Invalid user data for loginUser')
      return
    }
    const safeData = sanitizeUser(userData)
    setUser(safeData)
    localStorage.setItem('fyt_user', JSON.stringify(safeData))
    localStorage.setItem('fyt_userId', safeData._id || safeData.id)
  }, [])

  const clearError = useCallback(() => setError(null), [])

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    loginUser,
    isAuthenticated: !!user,
    setError,
    clearError
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext
