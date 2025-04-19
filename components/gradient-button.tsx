"use client"

import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import { Button } from "@/ui-components/button"
import type { ButtonProps } from "@/ui-components/button"

interface GradientButtonProps extends ButtonProps {
  gradientDirection?: "diagonal" | "horizontal" | "vertical"
}

export function GradientButton({ children, className, gradientDirection = "vertical", ...props }: GradientButtonProps) {
  const { theme } = useTheme()
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark"

  // Only apply gradient if using one of our gradient themes
  if (!isGradientTheme) {
    return (
      <Button className={className} {...props}>
        {children}
      </Button>
    )
  }

  // Determine gradient class based on direction
  const gradientClass = {
    diagonal: "bg-gradient-to-tr",
    horizontal: "bg-gradient-to-r",
    vertical: "bg-gradient-to-b",
  }[gradientDirection]

  // Apply theme-specific gradients
  const themeGradientClasses = {
    "royal-blue": `${gradientClass} from-[#0288d1] to-[#01579b] hover:from-[#039be5] hover:to-[#0277bd] text-white`,
    "sky-blue-dark": `${gradientClass} from-[#90CAF9] to-[#82B1FF] hover:from-[#82B1FF] hover:to-[#90CAF9] text-[#0f2027]`,
  }[theme]

  return (
    <Button
      className={cn(
        "transition-all duration-300 shadow hover:shadow-md hover:-translate-y-0.5",
        themeGradientClasses,
        className,
      )}
      {...props}
    >
      {children}
    </Button>
  )
}
