import React, { createContext, useContext, useState, useEffect } from 'react'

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

  // Show popup if no subscription (after a small delay for better UX)
  useEffect(() => {
    if (!subscription) {
      const timer = setTimeout(() => {
        setShowPopup(true)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [subscription])

  const saveSubscription = (data) => {
    const subscriptionData = {
      email: data.email,
      name: data.name,
      country: data.country,
      subscribedAt: new Date().toISOString()
    }
    setSubscription(subscriptionData)
    localStorage.setItem('subscription', JSON.stringify(subscriptionData))
    setShowPopup(false)
  }

  const clearSubscription = () => {
    setSubscription(null)
    localStorage.removeItem('subscription')
  }

  const closePopup = () => {
    setShowPopup(false)
  }

  const openPopup = () => {
    setShowPopup(true)
  }

  return (
    <SubscribeContext.Provider
      value={{
        subscription,
        saveSubscription,
        clearSubscription,
        showPopup,
        closePopup,
        openPopup
      }}
    >
      {children}
    </SubscribeContext.Provider>
  )
}
