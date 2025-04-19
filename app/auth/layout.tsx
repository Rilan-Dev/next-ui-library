import type React from "react"
import type { Metadata } from "next"
import { ThemeProvider } from "@/theme-provider"
import { EnhancedThemeSwitcher } from "@/components/enhanced-theme-switcher"

export const metadata: Metadata = {
  title: "Authentication",
  description: "Authentication pages for the application",
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="default" enableSystem>
      <div className="min-h-screen">
        {children}
        <EnhancedThemeSwitcher />
      </div>
    </ThemeProvider>
  )
}
