"use client"

import type React from "react"
import { useState, useRef, useEffect, type KeyboardEvent, type ClipboardEvent } from "react"
import { cn } from "@/lib/utils"

interface OtpInputProps {
  length?: number
  onComplete?: (otp: string) => void
  className?: string
  inputClassName?: string
  disabled?: boolean
  autoFocus?: boolean
}

export function OtpInput({
  length = 6,
  onComplete,
  className,
  inputClassName,
  disabled = false,
  autoFocus = true,
}: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""))
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  // Initialize refs array
  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, length)
  }, [length])

  // Auto focus on first input
  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [autoFocus])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value

    // Only accept numbers
    if (!/^\d*$/.test(value)) return

    // Take the last character if multiple characters are pasted/entered
    const digit = value.substring(value.length - 1)

    // Update the OTP array
    const newOtp = [...otp]
    newOtp[index] = digit
    setOtp(newOtp)

    // Call onComplete if all fields are filled
    if (newOtp.every((v) => v !== "") && onComplete) {
      onComplete(newOtp.join(""))
    }

    // Move to next input if current one is filled
    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    // Move to previous input on backspace if current input is empty
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }

    // Move to next input on right arrow
    if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }

    // Move to previous input on left arrow
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>, index: number) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData("text/plain").trim()

    // Only proceed if pasted data contains only numbers
    if (!/^\d+$/.test(pastedData)) return

    const digits = pastedData.split("").slice(0, length - index)

    const newOtp = [...otp]
    digits.forEach((digit, i) => {
      if (index + i < length) {
        newOtp[index + i] = digit
      }
    })

    setOtp(newOtp)

    // Focus on the next empty input or the last input
    const nextEmptyIndex = newOtp.findIndex((v) => v === "")
    if (nextEmptyIndex !== -1) {
      inputRefs.current[nextEmptyIndex]?.focus()
    } else {
      inputRefs.current[length - 1]?.focus()

      // Call onComplete if all fields are filled
      if (newOtp.every((v) => v !== "") && onComplete) {
        onComplete(newOtp.join(""))
      }
    }
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          pattern="\d*"
          maxLength={1}
          value={otp[index]}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={(e) => handlePaste(e, index)}
          disabled={disabled}
          className={cn(
            "h-12 w-12 rounded-md border border-input bg-background text-center text-lg font-medium shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50 sm:h-14 sm:w-14",
            inputClassName,
          )}
          aria-label={`OTP digit ${index + 1}`}
        />
      ))}
    </div>
  )
}
