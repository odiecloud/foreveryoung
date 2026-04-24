import React, { createContext, useContext, useState, useEffect, useRef } from 'react'

const SubscribeContext = createContext()

export const useSubscribe = () => {
  const context = useContext(SubscribeContext)
  if (!context) {
    throw new Error('useSubscribe must be used within SubscribeProvider')
  }
  return context
}

export const SubscribeProvider = ({ children }) => {
  const [subscription, setSubscription] = useState(null)
  const [showPopup, setShowPopup] = useState(false)
  const [closedOnCurrentPage, setClosedOnCurrentPage] = useState(false)

  // Load subscription from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('subscription')
    if (saved) {
      try {
        setSubscription(JSON.parse(saved))
      } catch (e) {
        console.error('Error loading subscription:', e)
      }
    }
  }, [])

  const saveSubscription = (data) => {
    const subscriptionData = {
      email: data.email,
      name: data.name,
      country: data.country,
      whatsapp: data.whatsapp,
      subscribedAt: new Date().toISOString()
    }
    setSubscription(subscriptionData)
    localStorage.setItem('subscription', JSON.stringify(subscriptionData))
    setShowPopup(false)

    const onSuccess = onSuccessRef.current
    onSuccessRef.current = null
    if (typeof onSuccess === 'function') {
      onSuccess()
    }
  }

  const clearSubscription = () => {
    setSubscription(null)
    localStorage.removeItem('subscription')
  }

  const closePopup = () => {
    setShowPopup(false)
    setClosedOnCurrentPage(true)
  }

  const openPopup = () => {
    if (!closedOnCurrentPage && !subscription) {
      setShowPopup(true)
    }
  }

  const resetForNewPage = () => {
    setClosedOnCurrentPage(false)
    if (!subscription) {
      setShowPopup(true)
    }
  }

  return (
    <SubscribeContext.Provider
      value={{
        subscription,
        saveSubscription,
        clearSubscription,
        showPopup,
        closePopup,
        openPopup,
        resetForNewPage
      }}
    >
      {children}
    </SubscribeContext.Provider>
  )
}
