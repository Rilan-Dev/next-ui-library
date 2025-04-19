import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/theme-provider"
import { AuthProvider } from "@/contexts/auth-context"
import IdleTimeout from "@/components/idle-timeout"
import { EnhancedThemeSwitcher } from "@/components/enhanced-theme-switcher"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Next.js Application",
  description: "A Next.js application with authentication",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="default" enableSystem>
          <AuthProvider>
            {children}
            <IdleTimeout />
            <EnhancedThemeSwitcher />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
