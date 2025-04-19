import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Data Catalog Management Dashboard",
  description: "Monitor and manage your data catalog metrics and classification status",
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className="min-h-screen bg-background">{children}</div>
}
