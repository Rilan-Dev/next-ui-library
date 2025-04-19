"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { Settings, User, Info, UserCog, ArrowRight } from "lucide-react"

import { useAuth } from "@/context/auth-context"
import { authService } from "@/services/auth.service"
import { Card, CardContent } from "@/ui-components/card"
import { Button } from "@/ui-components/button"
import { cn } from "@/lib/utils"
import { GradientCard } from "@/components/gradient-card"

// Project card data
const projectCards = [
  {
    id: "data-catalog",
    title: "Data Catalog",
    description: "Comprehensive metadata management for your data assets",
    image: "/data-catalog-overview.png",
    route: "/projects/data-catalog",
    color: "from-blue-500 to-cyan-400",
  },
  {
    id: "data-quality",
    title: "Data Quality",
    description: "Monitor and improve your data quality metrics",
    image: "/data-quality-dashboard.png",
    route: "/projects/data-quality",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "reference-data",
    title: "Reference Data",
    description: "Centralize and standardize your reference data",
    image: "/interconnected-data-network.png",
    route: "/projects/reference-data",
    color: "from-amber-500 to-orange-500",
  },
  {
    id: "data-governance",
    title: "Data Governance",
    description: "Implement robust data governance policies",
    image: "/data-governance-overview.png",
    route: "/projects/data-governance",
    color: "from-emerald-500 to-green-500",
  },
]

// Navigation items
const navItems = [
  { id: "settings", icon: Settings, label: "Settings", route: "/settings" },
  { id: "profile-settings", icon: UserCog, label: "Profile Settings", route: "/profile/settings" },
  { id: "info", icon: Info, label: "Information", route: "/info" },
  { id: "profile", icon: User, label: "My Profile", route: "/profile" },
]

export default function MasterPage() {
  const { isAuthenticated, user, loading } = useAuth()
  const router = useRouter()
  const [isClient, setIsClient] = useState(false)
  const { theme } = useTheme()
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark"
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  // Set isClient to true when component mounts
  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    // Only redirect if we're on the client AND loading is complete AND not authenticated
    if (isClient && !loading && !isAuthenticated) {
      console.log("Not authenticated, redirecting to login page")
      router.push("/")
    }
  }, [isAuthenticated, loading, router, isClient])

  // Double-check manually if client-side auth check can access token
  useEffect(() => {
    if (isClient) {
      const token = authService.getAccessToken()
      console.log("Token available:", !!token)
    }
  }, [isClient])

  // Navigate to a specific route
  const navigateTo = (route: string) => {
    router.push(route)
  }

  // Show loading state
  if (loading || !isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  // If not authenticated, don't render anything (will redirect)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col">
        <div className="text-xl mb-4">Not authenticated</div>
        <button onClick={() => router.push("/")} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Go to Login
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header
        className={cn(
          "bg-card shadow-md",
          isGradientTheme && "gradient-transition",
          theme === "royal-blue" && "bg-gradient-to-r from-[#0288d1] to-[#01579b]",
          theme === "sky-blue-dark" && "bg-gradient-to-r from-[#1c313a] to-[#2c5364]",
        )}
      >
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className={cn("text-3xl font-bold", isGradientTheme && "text-white")}>Dashboard</h1>
          <div className="flex items-center space-x-2">
            <p className={cn("mr-4", isGradientTheme && "text-white")}>Welcome, {user?.username || "User"}</p>
            <Button
              variant="outline"
              size="sm"
              className={cn(isGradientTheme && "bg-white/20 text-white border-white/30 hover:bg-white/30")}
              onClick={() => authService.logout().then(() => router.push("/"))}
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Navigation Icons */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Quick Navigation</h2>
          <div className="flex flex-wrap gap-4">
            {navItems.map((item) => (
              <motion.div key={item.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <GradientCard
                  className="cursor-pointer w-[120px] h-[120px] flex flex-col items-center justify-center text-center"
                  onClick={() => navigateTo(item.route)}
                >
                  <item.icon
                    className={cn(
                      "h-8 w-8 mb-2",
                      isGradientTheme && theme === "royal-blue" && "text-[#0288d1]",
                      isGradientTheme && theme === "sky-blue-dark" && "text-[#90CAF9]",
                    )}
                  />
                  <p className="text-sm font-medium">{item.label}</p>
                </GradientCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projectCards.map((card) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: projectCards.indexOf(card) * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  transition: { duration: 0.2 },
                }}
                onHoverStart={() => setHoveredCard(card.id)}
                onHoverEnd={() => setHoveredCard(null)}
              >
                <Card
                  className={cn(
                    "overflow-hidden cursor-pointer h-full transition-all duration-300",
                    "border-2",
                    hoveredCard === card.id ? "border-primary" : "border-transparent",
                  )}
                  onClick={() => navigateTo(card.route)}
                >
                  <div className="relative">
                    <div className={cn("absolute inset-0 opacity-70", `bg-gradient-to-br ${card.color}`)} />
                    <img src={card.image || "/placeholder.svg"} alt={card.title} className="w-full h-40 object-cover" />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-lg font-semibold mb-1">{card.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{card.description}</p>
                    <div
                      className={cn(
                        "flex items-center text-sm font-medium",
                        isGradientTheme && theme === "royal-blue" && "text-[#0288d1]",
                        isGradientTheme && theme === "sky-blue-dark" && "text-[#90CAF9]",
                      )}
                    >
                      <span>Explore</span>
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* User Info Card */}
        <div className="mt-12">
          <GradientCard className="p-6">
            <h2 className="text-xl font-semibold mb-4">Account Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Username</p>
                <p className="font-medium">{user?.username || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">ID</p>
                <p className="font-medium">{user?.id || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Role</p>
                <p className="font-medium">{user?.rolecode === 1 ? "Administrator" : "User"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Role Code</p>
                <p className="font-medium">{user?.rolecode || "N/A"}</p>
              </div>
            </div>
          </GradientCard>
        </div>
      </main>
    </div>
  )
}
