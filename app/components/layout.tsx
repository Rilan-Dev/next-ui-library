import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Component Explorer - Next.js UI Component Library",
  description: "Explore and interact with all available UI components in the library.",
}

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
