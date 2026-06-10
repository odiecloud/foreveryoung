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
  // Store the callback to run after successful subscription
  const onSuccessRef = useRef(null)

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

    // Fire the pending callback (e.g. navigate to tour detail)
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
    // Don't clear the callback — user may click again
  }

  // Opens the popup. Optionally stores a callback to run after subscription.
  const openPopup = (callback) => {
    if (subscription) {
      // Already subscribed — run callback directly
      if (typeof callback === 'function') callback()
      return
    }
    if (typeof callback === 'function') {
      onSuccessRef.current = callback
    }
    setShowPopup(true)
  }

  // Called on every page navigation — always shows popup again if not subscribed
  const resetForNewPage = () => {
    onSuccessRef.current = null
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
