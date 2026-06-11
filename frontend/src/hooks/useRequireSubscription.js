import { useSubscribe } from '../context/SubscribeContext'

export const useRequireSubscription = () => {
  const { subscription, openPopup } = useSubscribe()

  /**
   * Call this before any gated action.
   * - If the user is subscribed: runs the callback immediately (or returns true).
   * - If not subscribed: opens the subscribe popup, stores the callback to run
   *   after subscription, and returns false.
   */
  const requireSubscription = (callback) => {
    if (subscription) {
      if (typeof callback === 'function') callback()
      return true
    }
    // Force open regardless of whether popup was previously closed on this page
    openPopup(typeof callback === 'function' ? callback : undefined)
    return false
  }

  return { subscription, requireSubscription }
}
