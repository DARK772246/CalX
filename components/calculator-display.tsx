"use client"

import { cn } from "@/lib/utils"

interface CalculatorDisplayProps {
  currentInput: string
  equation: string
  result: string
  className?: string
}

export function CalculatorDisplay({ currentInput, equation, result, className }: CalculatorDisplayProps) {
  return (
    <div
      className={cn(
        "bg-[var(--calc-display)] text-[var(--calc-display-text)] rounded-2xl p-6 mb-6",
        "shadow-inner border border-border/20",
        className,
      )}
    >
      {/* Status Bar */}
      <div className="flex justify-between items-center mb-4 text-sm opacity-60">
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 bg-current rounded-full"></div>
          <div className="w-1 h-1 bg-current rounded-full"></div>
          <div className="w-1 h-1 bg-current rounded-full"></div>
          <span className="ml-2">Calculator</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-4 h-2 border border-current rounded-sm">
            <div className="w-3/4 h-full bg-current rounded-sm"></div>
          </div>
          <span>9:41</span>
        </div>
      </div>

      {/* Equation History */}
      <div className="text-right mb-2 min-h-[1.5rem]">
        <span className="text-sm opacity-60 font-mono">{equation || " "}</span>
      </div>

      {/* Current Input */}
      <div className="text-right mb-2 min-h-[2rem]">
        <span className="text-2xl font-mono opacity-80">{currentInput || "0"}</span>
      </div>

      {/* Result */}
      <div className="text-right">
        <span className="text-4xl md:text-5xl font-mono font-light">{result || "0"}</span>
      </div>
    </div>
  )
}
