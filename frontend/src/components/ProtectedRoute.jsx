import React, { useContext, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext)
  const userId = localStorage.getItem('fyt_userId')
  const location = useLocation()

  // Prevent browser back button from accessing protected routes
  useEffect(() => {
    // Disable back button functionality for protected routes
    window.history.pushState(null, '', window.location.href)
    
    const handleBeforeUnload = () => {
      window.history.pushState(null, '', window.location.href)
    }

    window.addEventListener('popstate', handleBeforeUnload)
    return () => window.removeEventListener('popstate', handleBeforeUnload)
  }, [])

  // Check if user is authenticated
  if (!user && (!userId || userId === 'undefined' || userId === 'null')) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

export default ProtectedRoute
