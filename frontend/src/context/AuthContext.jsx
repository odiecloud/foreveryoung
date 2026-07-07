import React, { createContext, useState, useEffect, useCallback, useRef } from 'react'
import { ConvexReactClient } from 'convex/react'
import { api } from '../../../convex/_generated/api'

export const AuthContext = createContext()

const convexClient = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const initializingRef = useRef(false)

  useEffect(() => {
    if (initializingRef.current) return
    initializingRef.current = true
    const userDataStr = localStorage.getItem('fyt_user')
    const userId = localStorage.getItem('fyt_userId')
    if (userDataStr && userId) {
      try {
        const userData = JSON.parse(userDataStr)
        if (userData && userData._id) {
          if (userData.profileImage && userData.profileImage.length > 500 && !userData.profileImage.startsWith('http')) {
            delete userData.profileImage
            localStorage.setItem('fyt_user', JSON.stringify(userData))
          }
          setUser(userData)
          setError(null)
        } else {
          localStorage.removeItem('fyt_user')
          localStorage.removeItem('fyt_userId')
        }
      } catch (err) {
        localStorage.removeItem('fyt_user')
        localStorage.removeItem('fyt_userId')
      }
    }
  }, [])

  const login = useCallback(async (email, password) => {
    try {
      setLoading(true)
      setError(null)
      const result = await convexClient.mutation(api.users.login, { email: email.trim(), password })
      if (!result) throw new Error('Invalid credentials')
      const safeData = { ...result }
      if (safeData.profileImage && safeData.profileImage.length > 500 && !safeData.profileImage.startsWith('http')) {
        delete safeData.profileImage
      }
      setUser(safeData)
      localStorage.setItem('fyt_user', JSON.stringify(safeData))
      localStorage.setItem('fyt_userId', safeData._id)
      return safeData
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
      
      setUser(userData)
      localStorage.setItem('fyt_user', JSON.stringify(userData))
      localStorage.setItem('fyt_userId', userData.id || userData._id)
      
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
    // Strip large base64 profileImage before storing to prevent 431 errors
    const safeData = { ...userData }
    if (safeData.profileImage && safeData.profileImage.length > 500 && !safeData.profileImage.startsWith('http')) {
      delete safeData.profileImage
    }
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
