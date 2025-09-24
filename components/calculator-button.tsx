"use client"

import type React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface CalculatorButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: "number" | "operator" | "special" | "equals"
  className?: string
  disabled?: boolean
  size?: "sm" | "md" | "lg"
}

export function CalculatorButton({
  children,
  onClick,
  variant = "number",
  className,
  disabled = false,
  size = "md",
}: CalculatorButtonProps) {
  const [isPressed, setIsPressed] = useState(false)

  const handleClick = () => {
    if (disabled) return

    setIsPressed(true)
    setTimeout(() => setIsPressed(false), 100)
    onClick?.()
  }

  const getVariantStyles = () => {
    switch (variant) {
      case "number":
        return "bg-[var(--calc-number)] text-[var(--calc-number-text)] hover:bg-[var(--calc-number)]/80 active:bg-[var(--calc-number)]/70"
      case "operator":
        return "bg-[var(--calc-operator)] text-[var(--calc-operator-text)] hover:bg-[var(--calc-operator)]/80 active:bg-[var(--calc-operator)]/70"
      case "special":
        return "bg-[var(--calc-special)] text-[var(--calc-special-text)] hover:bg-[var(--calc-special)]/80 active:bg-[var(--calc-special)]/70"
      case "equals":
        return "bg-[var(--calc-equals)] text-[var(--calc-equals-text)] hover:bg-[var(--calc-equals)]/80 active:bg-[var(--calc-equals)]/70"
      default:
        return "bg-[var(--calc-number)] text-[var(--calc-number-text)]"
    }
  }

  const getSizeStyles = () => {
    switch (size) {
      case "sm":
        return "h-12 w-12 text-sm"
      case "md":
        return "h-16 w-16 text-lg"
      case "lg":
        return "h-20 w-20 text-xl"
      default:
        return "h-16 w-16 text-lg"
    }
  }

  return (
    <Button
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        "rounded-full font-medium transition-all duration-150 shadow-lg hover:shadow-xl",
        "border-0 focus:ring-2 focus:ring-ring focus:ring-offset-2",
        getSizeStyles(),
        getVariantStyles(),
        isPressed && "calc-button-press",
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      {children}
    </Button>
  )
}
