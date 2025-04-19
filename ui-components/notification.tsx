"use client"

import type React from "react"
import { X, Check, AlertCircle, Info } from "lucide-react"

import { cn } from "@/lib/utils"

export type NotificationType = "success" | "error" | "warning" | "info"

interface NotificationProps {
  type: NotificationType
  title: string
  description?: string
  onClose?: () => void
  className?: string
  actions?: React.ReactNode
}

const iconMap = {
  success: Check,
  error: X,
  warning: AlertCircle,
  info: Info,
}

const colorMap = {
  success: "bg-green-50 border-green-200 text-green-800",
  error: "bg-red-50 border-red-200 text-red-800",
  warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
  info: "bg-blue-50 border-blue-200 text-blue-800",
}

const iconColorMap = {
  success: "bg-green-100 text-green-600",
  error: "bg-red-100 text-red-600",
  warning: "bg-yellow-100 text-yellow-600",
  info: "bg-blue-100 text-blue-600",
}

export function Notification({ type, title, description, onClose, className, actions }: NotificationProps) {
  const Icon = iconMap[type]

  return (
    <div className={cn("flex w-full max-w-md rounded-lg border p-4 shadow-sm", colorMap[type], className)} role="alert">
      <div className="flex-shrink-0">
        <div className={cn("flex h-8 w-8 items-center justify-center rounded-full", iconColorMap[type])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="ml-3 flex-1">
        <h3 className="font-medium">{title}</h3>
        {description && <div className="mt-1 text-sm opacity-90">{description}</div>}
        {actions && <div className="mt-3 flex space-x-2">{actions}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          className="ml-auto -mx-1.5 -my-1.5 inline-flex h-8 w-8 items-center justify-center rounded-lg p-1.5 hover:bg-opacity-10 hover:bg-gray-500 focus:ring-2 focus:ring-gray-400"
          onClick={onClose}
          aria-label="Close"
        >
          <span className="sr-only">Close</span>
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
