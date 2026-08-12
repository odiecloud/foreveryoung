import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { useLocation } from 'react-router-dom'

const supportedLanguages = [
  { code: 'en', label: 'English', native: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Spanish', native: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'French', native: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'German', native: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh-CN', label: 'Chinese', native: '中文', flag: '🇨🇳' },
  { code: 'pt-BR', label: 'Portuguese (Brazil)', native: 'Português (Brasil)', flag: '🇧🇷' },
  { code: 'ja', label: 'Japanese', native: '日本語', flag: '🇯🇵' },
  { code: 'ko', label: 'Korean', native: '한국어', flag: '🇰🇷' },
  { code: 'ru', label: 'Russian', native: 'Русский', flag: '🇷🇺' },
  { code: 'ar', label: 'Arabic', native: 'العربية', flag: '🇸🇦' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  { code: 'it', label: 'Italian', native: 'Italiano', flag: '🇮🇹' },
  { code: 'nl', label: 'Dutch', native: 'Nederlands', flag: '🇳🇱' },
  { code: 'sv', label: 'Swedish', native: 'Svenska', flag: '🇸🇪' },
  { code: 'id', label: 'Indonesian', native: 'Bahasa Indonesia', flag: '🇮🇩' },
]

const DEFAULT_LANGUAGE = 'en'
const STORAGE_KEY = 'fyt-language-preference'

const normalizeLanguage = (lang) => {
  if (!lang) return DEFAULT_LANGUAGE
  return supportedLanguages.some(({ code }) => code === lang) ? lang : DEFAULT_LANGUAGE
}

const getStoredLanguage = () => {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return normalizeLanguage(stored || DEFAULT_LANGUAGE)
  } catch (error) {
    return DEFAULT_LANGUAGE
  }
}

const TranslationContext = createContext({
  language: DEFAULT_LANGUAGE,
  setLanguage: () => {},
  supportedLanguages,
  isTranslatorReady: false,
})

export const TranslationProvider = ({ children }) => {
  const location = useLocation()
  const [language, setLanguageState] = useState(() => getStoredLanguage())
  const [isTranslatorReady, setIsTranslatorReady] = useState(false)
  const [pendingLanguage, setPendingLanguage] = useState(null)

  const persistLanguage = useCallback((lang) => {
    const normalized = normalizeLanguage(lang)

    try {
      window.localStorage.setItem(STORAGE_KEY, normalized)
    } catch (error) {
      // Ignore storage failures and continue with in-memory state.
    }

    return normalized
  }, [])

  const clearTranslationCookie = useCallback(() => {
    const host = window.location.hostname
    const variants = [
      'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax',
      `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${host}; SameSite=Lax`,
      `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${host}; SameSite=Lax`,
    ]

    variants.forEach(cookie => {
      document.cookie = cookie
    })
  }, [])

  const setTranslationCookie = useCallback((lang) => {
    const normalized = normalizeLanguage(lang)
    if (normalized === DEFAULT_LANGUAGE) {
      clearTranslationCookie()
      return
    }

    const value = `/en/${normalized}`
    document.cookie = `googtrans=${value}; path=/; SameSite=Lax`
    if (window.location.hostname) {
      document.cookie = `googtrans=${value}; path=/; domain=${window.location.hostname}; SameSite=Lax`
      document.cookie = `googtrans=${value}; path=/; domain=.${window.location.hostname}; SameSite=Lax`
    }
  }, [clearTranslationCookie])

  const hideGoogleTranslateUI = useCallback(() => {
    const selectors = [
      '.goog-te-banner-frame',
      '.goog-toolbar-frame',
      '.goog-te-menu-frame',
      '.goog-te-balloon-frame',
      '.goog-te-tt-frame',
      '#goog-gt-tt',
      '.goog-tooltip',
      '.goog-te-gadget',
      '.goog-te-gadget-icon',
      '.goog-logo-link',
      '.goog-te-combo',
      '.skiptranslate',
      '#google_translate_element',
    ]

    selectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach(el => {
        if (el instanceof HTMLElement || el instanceof HTMLIFrameElement) {
          el.style.display = 'none'
          el.style.visibility = 'hidden'
          el.style.opacity = '0'
          el.style.height = '0'
          el.style.width = '0'
          el.style.maxHeight = '0'
          el.style.maxWidth = '0'
          el.style.overflow = 'hidden'
        }
      })
    })

    document.documentElement.style.top = '0'
    document.body.style.top = '0'
    document.body.style.marginTop = '0'
    document.body.style.paddingTop = '0'
  }, [])

  const applyTranslation = useCallback((lang, attempt = 0) => {
    const combo = document.querySelector('select.goog-te-combo')
    const normalized = normalizeLanguage(lang)

    if (normalized === DEFAULT_LANGUAGE) {
      clearTranslationCookie()
      if (combo) {
        combo.value = 'en'
        combo.dispatchEvent(new Event('change'))
      }
      hideGoogleTranslateUI()
      window.setTimeout(hideGoogleTranslateUI, 300)
      return
    }

    if (combo) {
      combo.value = normalized
      combo.dispatchEvent(new Event('change'))
      setTranslationCookie(normalized)
      hideGoogleTranslateUI()
      window.setTimeout(hideGoogleTranslateUI, 300)
      return
    }

    if (attempt < 5) {
      window.setTimeout(() => applyTranslation(normalized, attempt + 1), 250)
    }
  }, [clearTranslationCookie, setTranslationCookie, hideGoogleTranslateUI])

  const initGoogleTranslate = useCallback(() => {
    if (!window.google?.translate?.TranslateElement) {
      return
    }

    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'en',
        includedLanguages: supportedLanguages.map(lang => lang.code).join(','),
        autoDisplay: false,
      },
      'google_translate_element',
    )

    setIsTranslatorReady(true)
    hideGoogleTranslateUI()
  }, [hideGoogleTranslateUI])

  useEffect(() => {
    if (window.google?.translate?.TranslateElement) {
      initGoogleTranslate()
      return
    }

    window.googleTranslateElementInit = initGoogleTranslate

    const scriptId = 'fyt-google-translate-script'
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script')
      script.id = scriptId
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
      script.async = true
      document.body.appendChild(script)
    }
  }, [initGoogleTranslate])

  useEffect(() => {
    const storedLanguage = getStoredLanguage()
    setLanguageState(storedLanguage)

    if (storedLanguage === DEFAULT_LANGUAGE) {
      clearTranslationCookie()
      return
    }

    setTranslationCookie(storedLanguage)
  }, [clearTranslationCookie, setTranslationCookie])

  useEffect(() => {
    if (isTranslatorReady) {
      hideGoogleTranslateUI()
      const selectedLanguage = normalizeLanguage(language || DEFAULT_LANGUAGE)
      setTranslationCookie(selectedLanguage)
      if (pendingLanguage) {
        applyTranslation(pendingLanguage)
        setPendingLanguage(null)
      } else {
        applyTranslation(selectedLanguage)
      }
    }
  }, [isTranslatorReady, pendingLanguage, language, applyTranslation, hideGoogleTranslateUI, setTranslationCookie])

  const setLanguage = useCallback((lang) => {
    const selectedLanguage = normalizeLanguage(lang)
    setLanguageState(selectedLanguage)

    if (selectedLanguage === DEFAULT_LANGUAGE) {
      clearTranslationCookie()
      try {
        window.localStorage.removeItem(STORAGE_KEY)
      } catch (error) {
        // Ignore storage failures and continue with in-memory state.
      }
      if (isTranslatorReady) {
        applyTranslation(selectedLanguage)
      }
      return
    }

    persistLanguage(selectedLanguage)
    setTranslationCookie(selectedLanguage)
    if (isTranslatorReady) {
      applyTranslation(selectedLanguage)
    } else {
      setPendingLanguage(selectedLanguage)
    }
  }, [applyTranslation, clearTranslationCookie, isTranslatorReady, persistLanguage, setTranslationCookie])

  return (
    <TranslationContext.Provider value={{ language, setLanguage, supportedLanguages, isTranslatorReady }}>
      <div id="google_translate_element" style={{ display: 'none' }} />
      {children}
    </TranslationContext.Provider>
  )
}

export const useTranslation = () => useContext(TranslationContext)

export default TranslationContext
