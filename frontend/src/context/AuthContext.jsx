import React, { createContext, useState, useEffect } from 'react'
import { auth, setAuthToken, clearAuthToken, getAuthToken } from '../utils/api'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Check if user is already logged in on mount
  useEffect(() => {
    const verifyToken = async () => {
      const token = getAuthToken()
      if (token) {
        try {
          const response = await auth.verify()
          if (response.data.success && response.data.user) {
            setUser(response.data.user)
            setError(null)
          } else {
            clearAuthToken()
            setUser(null)
          }
        } catch (err) {
          clearAuthToken()
          setUser(null)
          setError(err.message)
        }
      }
      setLoading(false)
    }

    verifyToken()
  }, [])

  const login = async (email, password, role = 'client') => {
    try {
      setLoading(true)
      setError(null)
      const response = await auth.login({ email, password, role })

      if (response.data.success && response.data.token) {
        setAuthToken(response.data.token)
        setUser(response.data.user)
        return response.data
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Login failed'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const register = async (email, password, firstName, lastName, role = 'client') => {
    try {
      setLoading(true)
      setError(null)
      const response = await auth.register({
        email,
        password,
        firstName,
        lastName,
        role
      })

      if (response.data.success && response.data.token) {
        setAuthToken(response.data.token)
        setUser(response.data.user)
        return response.data
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Registration failed'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await auth.logout()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      clearAuthToken()
      setUser(null)
      setError(null)
    }
  }

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    setError,
    clearError: () => setError(null)
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext
