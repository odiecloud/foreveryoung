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

const TranslationContext = createContext({
  language: 'en',
  setLanguage: () => {},
  supportedLanguages,
  isTranslatorReady: false,
})

export const TranslationProvider = ({ children }) => {
  const location = useLocation()
  const [language, setLanguageState] = useState(() => localStorage.getItem('fyt_language') || 'en')
  const [isTranslatorReady, setIsTranslatorReady] = useState(false)
  const [pendingLanguage, setPendingLanguage] = useState(null)

  const setTranslationCookie = useCallback((lang) => {
    const value = lang === 'en' ? '/en/en' : `/en/${lang}`
    document.cookie = `googtrans=${value}; path=/`
    document.cookie = `googtrans=${value}; path=/; domain=${window.location.hostname}`
  }, [])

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

    if (combo) {
      combo.value = lang
      combo.dispatchEvent(new Event('change'))
      setTranslationCookie(lang)
      hideGoogleTranslateUI()
      window.setTimeout(hideGoogleTranslateUI, 300)
      return
    }

    if (attempt < 5) {
      window.setTimeout(() => applyTranslation(lang, attempt + 1), 250)
    }
  }, [setTranslationCookie, hideGoogleTranslateUI])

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
    if (isTranslatorReady) {
      hideGoogleTranslateUI()
      if (pendingLanguage) {
        applyTranslation(pendingLanguage)
        setPendingLanguage(null)
      } else if (language && language !== 'en') {
        applyTranslation(language)
      }
    }
  }, [isTranslatorReady, pendingLanguage, language, applyTranslation, hideGoogleTranslateUI])

  useEffect(() => {
    if (isTranslatorReady && language && language !== 'en') {
      applyTranslation(language)
    }
  }, [location.pathname, isTranslatorReady, language, applyTranslation])

  const setLanguage = useCallback((lang) => {
    localStorage.setItem('fyt_language', lang)
    setLanguageState(lang)
    if (isTranslatorReady) {
      applyTranslation(lang)
    } else {
      setPendingLanguage(lang)
    }
  }, [applyTranslation, isTranslatorReady])

  return (
    <TranslationContext.Provider value={{ language, setLanguage, supportedLanguages, isTranslatorReady }}>
      <div id="google_translate_element" style={{ display: 'none' }} />
      {children}
    </TranslationContext.Provider>
  )
}

export const useTranslation = () => useContext(TranslationContext)

export default TranslationContext
