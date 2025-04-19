"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart, Database, Home, Layers, Settings, Users, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useTheme } from "next-themes"

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Data Catalog",
    href: "/dashboard/catalog",
    icon: Database,
  },
  {
    title: "Data Quality",
    href: "/dashboard/quality",
    icon: BarChart,
  },
  {
    title: "Objects",
    href: "/dashboard/objects",
    icon: Layers,
  },
  {
    title: "Users",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
]

interface DashboardSidebarProps {
  isOpen: boolean
}

export function DashboardSidebar({ isOpen }: DashboardSidebarProps) {
  const pathname = usePathname()
  const { theme, resolvedTheme } = useTheme();
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark";
  const isDarkMode = resolvedTheme === "dark" || theme === "dark";
  
  return (
    <>
      {/* Mobile Sidebar */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background/80 backdrop-blur-sm transition-all duration-200 md:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
          isGradientTheme && theme === "royal-blue" && "bg-gradient-to-br from-[#0288d1] to-[#01579b]",
          isGradientTheme && theme === "sky-blue-dark" && "bg-gradient-to-br from-[#90CAF9] to-[#82B1FF]",
        )}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 border-r bg-background transition-transform duration-300 md:static md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          isGradientTheme && "gradient-transition",
          theme === "royal-blue" &&
            "bg-gradient-to-r from-[#0288d1] to-[#01579b]",
          isGradientTheme &&
            theme === "sky-blue-dark" &&
            "bg-gradient-to-br from-[#90CAF9] to-[#82B1FF]",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-between border-b px-4 md:hidden">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary p-1">
                <Database className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Data Catalog</span>
            </Link>
            <Button variant="ghost" size="icon">
              <X className="h-5 w-5" />
            </Button>
          </div>

          <ScrollArea className="flex-1 py-6">
            <nav className="grid items-start px-4 text-sm font-medium">
              <div className="space-y-1">
                {sidebarItems.map((item) => (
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
                                    <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                      pathname === item.href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                </Button>
                ))}
              </div>
            </nav>
          </ScrollArea>

          <div className="border-t p-4">
            <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
                <span className="text-sm font-medium text-primary-foreground">JD</span>
              </div>
              <div>
                <p className="text-sm font-medium">John Doe</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
