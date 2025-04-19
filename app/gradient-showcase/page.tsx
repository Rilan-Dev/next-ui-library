"use client"
import { useTheme } from "next-themes"
import { ArrowRight, Check, ChevronRight, Info, Settings, User } from "lucide-react"

import { Button } from "@/ui-components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui-components/card"
import { Navbar } from "@/layout/navbar"
import { Sidebar } from "@/layout/sidebar"
import { useMobile } from "@/hooks/use-mobile"
import { GradientButton } from "@/components/gradient-button"
import { GradientCard, GradientCardHeader, GradientCardContent, GradientCardFooter } from "@/components/gradient-card"
import { cn } from "@/lib/utils"

export default function GradientShowcasePage() {
  const { theme, setTheme } = useTheme()
  const isMobile = useMobile()
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark"

  // Function to switch to a gradient theme if not already using one
  const ensureGradientTheme = () => {
    if (!isGradientTheme) {
      setTheme("royal-blue")
    }
  }

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-muted/20">
        {!isMobile && (
          <aside className="w-64 border-r hidden md:block">
            <Sidebar />
          </aside>
        )}
        <main className="flex-1">
          <div className="container py-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight">Gradient UI Showcase</h1>
              <p className="text-muted-foreground">
                Explore the beautiful gradient effects in the Royal Blue and Sky Blue themes.
              </p>

              {!isGradientTheme && (
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md text-yellow-800">
                  <div className="flex items-start">
                    <Info className="h-5 w-5 mr-2 mt-0.5" />
                    <div>
                      <p className="font-medium">You're not using a gradient theme</p>
                      <p className="text-sm mt-1">
                        Switch to a gradient theme to see the full effects showcased on this page.
                      </p>
                      <div className="mt-3 flex gap-2">
                        <Button onClick={() => setTheme("royal-blue")} size="sm">
                          Use Royal Blue
                        </Button>
                        <Button onClick={() => setTheme("sky-blue-dark")} variant="outline" size="sm">
                          Use Sky Blue Dark
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <GradientCard>
                <GradientCardHeader>
                  <CardTitle>Gradient Cards</CardTitle>
                  <CardDescription>Cards with subtle gradient backgrounds that enhance visual appeal</CardDescription>
                </GradientCardHeader>
                <GradientCardContent>
                  <p>
                    These cards use subtle gradients that match the current theme. They also have hover effects that add
                    depth and interactivity to your interface.
                  </p>
                </GradientCardContent>
                <GradientCardFooter className="flex justify-between">
                  <Button variant="outline" size="sm">
                    Cancel
                  </Button>
                  <GradientButton size="sm">Save Changes</GradientButton>
                </GradientCardFooter>
              </GradientCard>

              <GradientCard>
                <GradientCardHeader>
                  <CardTitle>User Profile</CardTitle>
                  <CardDescription>Manage your account settings and preferences</CardDescription>
                </GradientCardHeader>
                <GradientCardContent>
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "h-16 w-16 rounded-full flex items-center justify-center text-2xl font-bold",
                        isGradientTheme && "gradient-transition",
                        theme === "royal-blue" && "bg-gradient-to-br from-[#1976d2] to-[#1565c0] text-white",
                        theme === "sky-blue-dark" && "bg-gradient-to-br from-[#90CAF9] to-[#82B1FF] text-[#0f2027]",
                      )}
                    >
                      JD
                    </div>
                    <div>
                      <h3 className="font-medium">John Doe</h3>
                      <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                    </div>
                  </div>
                </GradientCardContent>
                <GradientCardFooter>
                  <GradientButton className="w-full" gradientDirection="horizontal">
                    <User className="mr-2 h-4 w-4" /> Edit Profile
                  </GradientButton>
                </GradientCardFooter>
              </GradientCard>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-4">Gradient Buttons</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Button Variations</CardTitle>
                    <CardDescription>Different gradient button styles and directions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium mb-2">Diagonal Gradients (Default)</h3>
                      <div className="flex flex-wrap gap-2">
                        <GradientButton>Primary Action</GradientButton>
                        <GradientButton variant="outline">Secondary Action</GradientButton>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium mb-2">Horizontal Gradients</h3>
                      <div className="flex flex-wrap gap-2">
                        <GradientButton gradientDirection="horizontal">Horizontal Gradient</GradientButton>
                        <GradientButton gradientDirection="horizontal" variant="outline">
                          Outline Version
                        </GradientButton>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium mb-2">Vertical Gradients</h3>
                      <div className="flex flex-wrap gap-2">
                        <GradientButton gradientDirection="vertical">Vertical Gradient</GradientButton>
                        <GradientButton gradientDirection="vertical" variant="outline">
                          Outline Version
                        </GradientButton>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Button with Icons</CardTitle>
                    <CardDescription>Gradient buttons with various icon placements</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <GradientButton>
                        <Settings className="mr-2 h-4 w-4" /> Settings
                      </GradientButton>

                      <GradientButton>
                        Continue <ArrowRight className="ml-2 h-4 w-4" />
                      </GradientButton>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <GradientButton size="sm">
                        <Check className="mr-2 h-4 w-4" /> Confirm
                      </GradientButton>

                      <GradientButton size="lg">
                        Next Step <ChevronRight className="ml-2 h-4 w-4" />
                      </GradientButton>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-4">Gradient UI Elements</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GradientCard>
                  <div
                    className={cn(
                      "h-40 rounded-t-lg",
                      isGradientTheme && "gradient-transition",
                      theme === "royal-blue" && "bg-gradient-to-br from-[#1976d2] to-[#1565c0]",
                      theme === "sky-blue-dark" && "bg-gradient-to-br from-[#1c313a] to-[#0f2027]",
                    )}
                  ></div>
                  <GradientCardContent className="pt-4">
                    <h3 className="font-medium mb-1">Gradient Header</h3>
                    <p className="text-sm text-muted-foreground">
                      Cards with gradient headers create visual separation
                    </p>
                  </GradientCardContent>
                </GradientCard>

                <GradientCard>
                  <GradientCardContent className="p-0">
                    <div
                      className={cn(
                        "h-2 rounded-t-lg",
                        isGradientTheme && "gradient-transition",
                        theme === "royal-blue" && "bg-gradient-to-r from-[#1976d2] to-[#82B1FF]",
                        theme === "sky-blue-dark" && "bg-gradient-to-r from-[#90CAF9] to-[#82B1FF]",
                      )}
                    ></div>
                    <div className="p-6">
                      <h3 className="font-medium mb-1">Gradient Accent</h3>
                      <p className="text-sm text-muted-foreground">Subtle gradient accents add a touch of color</p>
                    </div>
                  </GradientCardContent>
                </GradientCard>

                <GradientCard>
                  <GradientCardContent className="p-6">
                    <div
                      className={cn(
                        "w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center",
                        isGradientTheme && "gradient-transition",
                        theme === "royal-blue" && "bg-gradient-to-br from-[#1976d2] to-[#82B1FF] text-white",
                        theme === "sky-blue-dark" && "bg-gradient-to-br from-[#90CAF9] to-[#82B1FF] text-[#0f2027]",
                      )}
                    >
                      <Settings className="h-8 w-8" />
                    </div>
                    <h3 className="font-medium mb-1 text-center">Gradient Icon</h3>
                    <p className="text-sm text-muted-foreground text-center">Icons with gradient backgrounds</p>
                  </GradientCardContent>
                </GradientCard>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-4">Gradient Dashboard Elements</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Total Users", value: "3,721", increase: "+12%" },
                  { title: "Revenue", value: "$12,234", increase: "+8.5%" },
                  { title: "Active Now", value: "573", increase: "+24%" },
                ].map((stat, index) => (
                  <GradientCard key={index} className="overflow-hidden">
                    <div className="relative">
                      <GradientCardContent className="p-6">
                        <h3 className="text-sm font-medium text-muted-foreground">{stat.title}</h3>
                        <p className="text-3xl font-bold mt-2">{stat.value}</p>
                        <span
                          className={cn(
                            "text-xs font-medium px-2 py-1 rounded-full",
                            isGradientTheme && "gradient-transition",
                            theme === "royal-blue" && "bg-[#1976d2]/10 text-[#1976d2]",
                            theme === "sky-blue-dark" && "bg-[#90CAF9]/20 text-[#90CAF9]",
                          )}
                        >
                          {stat.increase}
                        </span>
                      </GradientCardContent>
                      <div
                        className={cn(
                          "absolute bottom-0 left-0 right-0 h-1",
                          isGradientTheme && "gradient-transition",
                          theme === "royal-blue" && "bg-gradient-to-r from-[#1976d2] to-[#82B1FF]",
                          theme === "sky-blue-dark" && "bg-gradient-to-r from-[#90CAF9] to-[#82B1FF]",
                        )}
                      ></div>
                    </div>
                  </GradientCard>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
