"use client"

import { useTheme } from "next-themes"
import { Button } from "@/ui-components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/ui-components/card"
import { cn } from "@/lib/utils"

export function GradientShowcase() {
  const { theme } = useTheme()
  const hasGradients = theme === "royal-blue" || theme === "sky-blue-dark"
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark"

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Gradient Effects Showcase</h2>

      {hasGradients ? (
        <>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Gradient Buttons</h3>
            <div className="flex flex-wrap gap-4">
              <Button className="gradient-button">Gradient Button</Button>
              <Button variant="outline">Regular Button</Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Gradient Cards</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="gradient-card">
                <CardHeader>
                  <CardTitle>Gradient Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>This card has a subtle gradient background effect.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Regular Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>This is a regular card without gradient effects.</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Gradient Header</h3>
            <div className="gradient-header rounded-lg p-6">
              <h2 className="text-xl font-bold">Gradient Header Example</h2>
              <p>This header section uses a gradient background.</p>
            </div>
          </div>
          <div
            className={cn(
              "w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center",
              isGradientTheme && "gradient-transition",
              theme === "royal-blue" && "bg-gradient-to-b from-[#0288d1] to-[#01579b] text-white",
              theme === "sky-blue-dark" && "bg-gradient-to-br from-[#90CAF9] to-[#82B1FF] text-[#0f2027]",
            )}
          ></div>
        </>
      ) : (
        <div className="p-6 border rounded-lg bg-muted/50">
          <p>Switch to the "Royal Blue Gradient" or "Sky Blue Dark" theme to see gradient effects.</p>
        </div>
      )}
    </div>
  )
}
