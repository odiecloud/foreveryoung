import React, { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Check if user is already logged in on mount (use localStorage instead of API)
  useEffect(() => {
    const checkAuthStatus = () => {
      const authToken = localStorage.getItem('authToken')
      const userRole = localStorage.getItem('userRole')
      const userEmail = localStorage.getItem('userEmail')

      if (authToken && userRole) {
        setUser({
          email: userEmail,
          role: userRole
        })
        setError(null)
      } else {
        setUser(null)
      }
      setLoading(false)
    }

    checkAuthStatus()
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
