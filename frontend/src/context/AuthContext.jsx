import React, { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Check if user is already logged in on mount
  useEffect(() => {
    const userDataStr = localStorage.getItem('fyt_user')
    if (userDataStr) {
      try {
        const userData = JSON.parse(userDataStr)
        setUser(userData)
        setError(null)
      } catch (err) {
        console.error('Error parsing user data:', err)
        localStorage.removeItem('fyt_user')
        localStorage.removeItem('fyt_userId')
      }
    }
  }, [])

  const login = async (email, password) => {
    try {
      setLoading(true)
      setError(null)
      
      // This will be called via mutation from the Register/Login pages
      // We'll receive the user data directly from the Convex mutation
      return true
    } catch (err) {
      const errorMessage = err.message || 'Login failed'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const register = async (userData) => {
    try {
      setLoading(true)
      setError(null)
      
      // Store user data
      setUser(userData)
      localStorage.setItem(
        'fyt_user',
        JSON.stringify(userData)
      )
      localStorage.setItem('fyt_userId', userData.id)
      
      return userData
    } catch (err) {
      const errorMessage = err.message || 'Registration failed'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setError(null)
    localStorage.removeItem('fyt_user')
    localStorage.removeItem('fyt_userId')
    // Redirect to home immediately
    window.location.href = '/'
  }

  const loginUser = (userData) => {
    setUser(userData)
    localStorage.setItem('fyt_user', JSON.stringify(userData))
    localStorage.setItem('fyt_userId', userData._id || userData.id)
  }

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
    clearError: () => setError(null)
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext
