"use client"

import type React from "react"
import { useTranslation } from "@/locale/locale-provider"

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useTranslation()

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLocale(e.target.value as any)
  }

  return (
    <div className="flex items-center">
      <select
        value={locale}
        onChange={handleLanguageChange}
        className="h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        <option value="en">English</option>
        <option value="fr">Français</option>
        <option value="es">Español</option>
        <option value="de">Deutsch</option>
        <option value="ar">العربية</option>
      </select>
    </div>
  )
}
