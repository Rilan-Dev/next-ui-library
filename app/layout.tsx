import type React from "react"
import { AuthProvider } from "@/context/auth-context"
import { LocaleProvider } from "@/locale/locale-provider"
import { IdleTimer } from "@/components/idle-timer"
import { ToastContainer } from "@/components/toast"
import { ThemeProvider } from "@/theme-provider"
import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <LocaleProvider defaultLocale="en">
            <AuthProvider>
              {children}
              <IdleTimer />
              <ToastContainer />
            </AuthProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.dev'
    };
