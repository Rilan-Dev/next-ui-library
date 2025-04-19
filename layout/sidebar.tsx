"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { Button } from "@/ui-components/button"

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const { theme } = useTheme()
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark"

  const sidebarItems = [
    {
      title: "Dashboard",
      items: [
        { label: "Overview", href: "/dashboard" },
        { label: "Analytics", href: "/dashboard/analytics" },
        { label: "Reports", href: "/dashboard/reports" },
      ],
    },
    {
      title: "User Management",
      items: [
        { label: "Users", href: "/users" },
        { label: "Teams", href: "/teams" },
        { label: "Roles", href: "/roles" },
      ],
    },
    {
      title: "Settings",
      items: [
        { label: "General", href: "/settings" },
        { label: "Security", href: "/settings/security" },
        { label: "Appearance", href: "/settings/appearance" },
      ],
    },
  ]

  return (
    <div
      className={cn(
        "pb-12 transition-all duration-300",
        isGradientTheme && "gradient-transition",
        theme === "royal-blue" && "bg-gradient-to-b from-[#0288d1] to-[#01579b]",
        theme === "sky-blue-dark" && "bg-gradient-to-b from-[#1c313a] to-[#0f2027]",
        className,
      )}
    >
      <div className="space-y-4 py-4">
        {sidebarItems.map((section) => (
          <div key={section.title} className="px-3 py-2">
            <h2 className={cn("mb-2 px-4 text-lg font-semibold tracking-tight", isGradientTheme && "text-white/90")}>
              {section.title}
            </h2>
            <div className="space-y-1">
              {section.items.map((item) => (
                <Button
                  key={item.href}
                  variant={pathname === item.href ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    isGradientTheme && pathname !== item.href && "text-white/80 hover:text-white hover:bg-white/10",
                    isGradientTheme && pathname === item.href && "bg-white/20 text-white",
                  )}
                  asChild
                >
                  <Link href={item.href}>{item.label}</Link>
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
