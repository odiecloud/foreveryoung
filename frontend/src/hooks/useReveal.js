import { useEffect } from 'react'

/**
 * useReveal — global scroll-reveal hook.
 * Observes every element with class "reveal-item" and adds
 * "is-visible" when it enters the viewport, triggering the
 * CSS fade+slide-up transition defined in globals.css.
 *
 * Call once in App.jsx or MainLayout.jsx.
 */
const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            // Once visible, stop observing to save resources
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,      // trigger when 12% of element is visible
        rootMargin: '0px 0px -40px 0px'  // slight offset from bottom
      }
    )

    // Observe all current reveal items
    const observe = () => {
      document.querySelectorAll('.reveal-item').forEach(el => {
        // Only observe elements not yet visible
        if (!el.classList.contains('is-visible')) {
          observer.observe(el)
        }
      })
    }

    observe()

    // Re-observe on route changes (new elements added to DOM)
    // Use a MutationObserver to catch dynamically added elements
    const mutationObserver = new MutationObserver(observe)
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [])
}

export default useReveal
