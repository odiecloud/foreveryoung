import React, { useContext } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext)
  const userId = localStorage.getItem('fyt_userId')
  const location = useLocation()

  if (!user && (!userId || userId === 'undefined' || userId === 'null')) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

export default ProtectedRoute
