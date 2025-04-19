"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { translations } from "./translations"

type Locale = "en" | "fr" | "es" | "de" | "ar"

interface LocaleContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
  dir: "ltr" | "rtl"
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

interface LocaleProviderProps {
  children: ReactNode
  defaultLocale?: Locale
}

export function LocaleProvider({ children, defaultLocale = "en" }: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    // Try to get the locale from localStorage if we're in the browser
    if (typeof window !== "undefined") {
      const savedLocale = localStorage.getItem("locale") as Locale
      return savedLocale || defaultLocale
    }
    return defaultLocale
  })

  // Determine text direction based on locale
  const dir = locale === "ar" ? "rtl" : "ltr"

  // Update localStorage when locale changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("locale", locale)
      // Update the dir attribute on the html element
      document.documentElement.dir = dir
    }
  }, [locale, dir])

  // Translation function
  const t = (key: string): string => {
    const keys = key.split(".")
    let value = translations[locale]

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k]
      } else {
        // Fallback to English or return the key itself if not found
        let fallback = translations["en"]
        for (const fk of keys) {
          if (fallback && typeof fallback === "object" && fk in fallback) {
            fallback = fallback[fk]
          } else {
            return key
          }
        }
        return typeof fallback === "string" ? fallback : key
      }
    }

    return typeof value === "string" ? value : key
  }

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
  }

  return <LocaleContext.Provider value={{ locale, setLocale, t, dir }}>{children}</LocaleContext.Provider>
}

export function useTranslation() {
  const context = useContext(LocaleContext)
  if (context === undefined) {
    throw new Error("useTranslation must be used within a LocaleProvider")
  }
  return context
}
