import { useSubscribe } from '../context/SubscribeContext'

export const useRequireSubscription = () => {
  const { subscription, openPopup } = useSubscribe()

  const requireSubscription = (callback) => {
    if (!subscription) {
      openPopup(callback)
      return false
    }
    if (callback) {
      callback()
    }
    return true
  }

  return { subscription, requireSubscription }
}
