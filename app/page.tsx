"use client"

import { useState, useEffect } from "react"
import { ScientificCalculator } from "@/components/scientific-calculator"
import { TabletCalculator } from "@/components/tablet-calculator"
import { Button } from "@/components/ui/button"
import { Smartphone, Tablet, RotateCcw } from "lucide-react"

export default function CalculatorApp() {
  const [viewMode, setViewMode] = useState<"mobile" | "tablet-portrait" | "tablet-landscape">("mobile")
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const checkFullscreen = () => {
      setIsFullscreen(window.innerHeight === screen.height)
    }

    checkFullscreen()
    window.addEventListener("resize", checkFullscreen)

    return () => window.removeEventListener("resize", checkFullscreen)
  }, [])

  useEffect(() => {
    const isMobile = window.innerWidth < 768
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024

    if (isMobile) {
      setViewMode("mobile")
    } else if (isTablet) {
      setViewMode("tablet-portrait")
    }
  }, [])

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <div className="w-full px-4 py-2 bg-background/95 backdrop-blur-sm border-b border-border/50">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">C</span>
            </div>
            <h1 className="text-xl font-semibold text-foreground">CalX</h1>
          </div>

          {/* Device Mode Selector - Hidden on mobile for full-screen experience */}
          <div className="hidden md:flex gap-2">
            <Button
              onClick={() => setViewMode("mobile")}
              variant={viewMode === "mobile" ? "default" : "outline"}
              size="sm"
              className="flex items-center gap-1"
            >
              <Smartphone className="h-3 w-3" />
              Mobile
            </Button>
            <Button
              onClick={() => setViewMode("tablet-portrait")}
              variant={viewMode === "tablet-portrait" ? "default" : "outline"}
              size="sm"
              className="flex items-center gap-1"
            >
              <Tablet className="h-3 w-3" />
              Portrait
            </Button>
            <Button
              onClick={() => setViewMode("tablet-landscape")}
              variant={viewMode === "tablet-landscape" ? "default" : "outline"}
              size="sm"
              className="flex items-center gap-1"
            >
              <RotateCcw className="h-3 w-3" />
              Landscape
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-2 md:p-4">
        {viewMode === "mobile" && (
          <div className="w-full max-w-sm h-full">
            <ScientificCalculator />
          </div>
        )}

        {viewMode === "tablet-portrait" && (
          <div className="w-full max-w-2xl">
            <TabletCalculator orientation="portrait" />
          </div>
        )}

        {viewMode === "tablet-landscape" && (
          <div className="w-full max-w-6xl">
            <TabletCalculator orientation="landscape" />
          </div>
        )}
      </div>
    </div>
  )
}
