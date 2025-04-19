"use client"

import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/ui-components/card"
import type { CardProps } from "@/ui-components/card"

interface GradientCardProps extends CardProps {
  hoverEffect?: boolean
}

export function GradientCard({ children, className, hoverEffect = true, ...props }: GradientCardProps) {
  const { theme } = useTheme()
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark"

  return (
    <Card
      className={cn(
        "transition-all duration-300",
        isGradientTheme && "gradient-transition",
        isGradientTheme && hoverEffect && "hover:-translate-y-1 hover:shadow-lg",
        theme === "royal-blue" && "gradient-card border-[#0288d1]/20",
        theme === "sky-blue-dark" && "gradient-card border-white/10",
        className,
      )}
      {...props}
    >
      {children}
    </Card>
  )
}

export function GradientCardHeader({ className, ...props }) {
  const { theme } = useTheme()
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark"

  return (
    <CardHeader
      className={cn(
        theme === "royal-blue" && "text-[#0288d1]",
        theme === "sky-blue-dark" && "text-white/90",
        className,
      )}
      {...props}
    />
  )
}

export function GradientCardTitle({ className, ...props }) {
  const { theme } = useTheme()
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark"

  return (
    <CardTitle
      className={cn(
        theme === "royal-blue" && "text-[#0288d1]",
        theme === "sky-blue-dark" && "text-white/90",
        className,
      )}
      {...props}
    />
  )
}

export function GradientCardContent({ className, ...props }) {
  return <CardContent className={className} {...props} />
}

export function GradientCardFooter({ className, ...props }) {
  return <CardFooter className={className} {...props} />
}
