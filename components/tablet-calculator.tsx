"use client"

import { useState, useCallback } from "react"
import { CalculatorButton } from "./calculator-button"
import { CalculatorDisplay } from "./calculator-display"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { History, Settings, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

interface CalculatorState {
  currentInput: string
  equation: string
  result: string
  operator: string | null
  previousValue: string
  history: string[]
  memory: string[]
}

export function TabletCalculator({
  className,
  orientation = "landscape",
}: {
  className?: string
  orientation?: "landscape" | "portrait"
}) {
  const [state, setState] = useState<CalculatorState>({
    currentInput: "0",
    equation: "",
    result: "0",
    operator: null,
    previousValue: "",
    history: [],
    memory: [],
  })

  const [showHistory, setShowHistory] = useState(false)

  const updateState = useCallback((updates: Partial<CalculatorState>) => {
    setState((prev) => ({ ...prev, ...updates }))
  }, [])

  const handleNumber = useCallback(
    (num: string) => {
      updateState({
        currentInput: state.currentInput === "0" ? num : state.currentInput + num,
        result: state.currentInput === "0" ? num : state.currentInput + num,
      })
    },
    [state.currentInput, updateState],
  )

  const handleOperator = useCallback(
    (op: string) => {
      updateState({
        operator: op,
        previousValue: state.currentInput,
        equation: `${state.currentInput} ${op}`,
        currentInput: "0",
      })
    },
    [state.currentInput, updateState],
  )

  const handleEquals = useCallback(() => {
    if (state.operator && state.previousValue) {
      try {
        const prev = Number.parseFloat(state.previousValue)
        const current = Number.parseFloat(state.currentInput)
        let result = 0

        switch (state.operator) {
          case "+":
            result = prev + current
            break
          case "−":
            result = prev - current
            break
          case "×":
            result = prev * current
            break
          case "÷":
            result = current !== 0 ? prev / current : 0
            break
          case "^":
            result = Math.pow(prev, current)
            break
        }

        const equation = `${state.previousValue} ${state.operator} ${state.currentInput} =`
        const resultStr = result.toString()

        updateState({
          result: resultStr,
          currentInput: resultStr,
          equation,
          operator: null,
          previousValue: "",
          history: [...state.history, `${equation} ${resultStr}`],
        })
      } catch (error) {
        updateState({
          result: "Error",
          currentInput: "Error",
        })
      }
    }
  }, [state, updateState])

  const handleScientific = useCallback(
    (func: string) => {
      try {
        const current = Number.parseFloat(state.currentInput)
        let result = 0

        switch (func) {
          case "sin":
            result = Math.sin((current * Math.PI) / 180)
            break
          case "cos":
            result = Math.cos((current * Math.PI) / 180)
            break
          case "tan":
            result = Math.tan((current * Math.PI) / 180)
            break
          case "log":
            result = Math.log10(current)
            break
          case "ln":
            result = Math.log(current)
            break
          case "√":
            result = Math.sqrt(current)
            break
          case "!":
            result = current <= 0 ? 1 : Array.from({ length: current }, (_, i) => i + 1).reduce((a, b) => a * b, 1)
            break
          case "π":
            result = Math.PI
            break
          case "e":
            result = Math.E
            break
        }

        const resultStr = result.toString()
        updateState({
          result: resultStr,
          currentInput: resultStr,
          equation: `${func}(${current})`,
          history: [...state.history, `${func}(${current}) = ${resultStr}`],
        })
      } catch (error) {
        updateState({
          result: "Error",
          currentInput: "Error",
        })
      }
    },
    [state.currentInput, state.history, updateState],
  )

  const handleClear = useCallback(() => {
    updateState({
      currentInput: "0",
      equation: "",
      result: "0",
      operator: null,
      previousValue: "",
    })
  }, [updateState])

  const isLandscape = orientation === "landscape"

  return (
    <div
      className={cn("bg-card rounded-3xl p-8 shadow-2xl", isLandscape ? "max-w-6xl w-full" : "max-w-2xl", className)}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-light">Scientific Calculator</h1>
          <Button
            onClick={() => setShowHistory(!showHistory)}
            variant="ghost"
            size="sm"
            className="rounded-full w-12 h-12 p-0"
          >
            <History className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="rounded-full w-12 h-12 p-0">
            <Settings className="h-5 w-5" />
          </Button>
          <ThemeToggle />
        </div>
      </div>

      <div className={cn("grid gap-8", isLandscape ? "grid-cols-3" : "grid-cols-1")}>
        {/* Display Section */}
        <div className={cn(isLandscape ? "col-span-2" : "col-span-1")}>
          <CalculatorDisplay
            currentInput={state.currentInput}
            equation={state.equation}
            result={state.result}
            className="mb-8"
          />

          {/* History Panel */}
          {showHistory && (
            <div className="bg-muted rounded-2xl p-6 mb-8 max-h-48 overflow-y-auto slide-up">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium opacity-60">Calculation History</h3>
                <Button
                  onClick={() => updateState({ history: [] })}
                  variant="ghost"
                  size="sm"
                  className="rounded-full w-8 h-8 p-0"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
              {state.history.length === 0 ? (
                <p className="text-sm opacity-40">No calculations yet</p>
              ) : (
                <div className="space-y-2">
                  {state.history.slice(-10).map((calc, index) => (
                    <div key={index} className="text-sm font-mono opacity-60 p-2 bg-background/50 rounded-lg">
                      {calc}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Keypad Section */}
        <div className="space-y-6">
          {/* Scientific Functions */}
          <div className="grid grid-cols-4 gap-3">
            <CalculatorButton variant="operator" size="lg" onClick={() => handleScientific("sin")}>
              sin
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleScientific("cos")}>
              cos
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleScientific("tan")}>
              tan
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleScientific("log")}>
              log
            </CalculatorButton>

            <CalculatorButton variant="operator" size="lg" onClick={() => handleScientific("ln")}>
              ln
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleScientific("√")}>
              √
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleOperator("^")}>
              x^y
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleScientific("!")}>
              x!
            </CalculatorButton>
          </div>

          {/* Constants and Memory */}
          <div className="grid grid-cols-4 gap-3">
            <CalculatorButton variant="operator" size="lg" onClick={() => handleScientific("π")}>
              π
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleScientific("e")}>
              e
            </CalculatorButton>
            <CalculatorButton variant="special" size="lg" onClick={() => {}}>
              M+
            </CalculatorButton>
            <CalculatorButton variant="special" size="lg" onClick={() => {}}>
              M−
            </CalculatorButton>
          </div>

          {/* Main Keypad */}
          <div className="grid grid-cols-4 gap-4">
            {/* Row 1 */}
            <CalculatorButton variant="special" size="lg" onClick={handleClear}>
              AC
            </CalculatorButton>
            <CalculatorButton variant="special" size="lg" onClick={() => {}}>
              ±
            </CalculatorButton>
            <CalculatorButton variant="special" size="lg" onClick={() => {}}>
              %
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleOperator("÷")}>
              ÷
            </CalculatorButton>

            {/* Row 2 */}
            <CalculatorButton size="lg" onClick={() => handleNumber("7")}>
              7
            </CalculatorButton>
            <CalculatorButton size="lg" onClick={() => handleNumber("8")}>
              8
            </CalculatorButton>
            <CalculatorButton size="lg" onClick={() => handleNumber("9")}>
              9
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleOperator("×")}>
              ×
            </CalculatorButton>

            {/* Row 3 */}
            <CalculatorButton size="lg" onClick={() => handleNumber("4")}>
              4
            </CalculatorButton>
            <CalculatorButton size="lg" onClick={() => handleNumber("5")}>
              5
            </CalculatorButton>
            <CalculatorButton size="lg" onClick={() => handleNumber("6")}>
              6
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleOperator("−")}>
              −
            </CalculatorButton>

            {/* Row 4 */}
            <CalculatorButton size="lg" onClick={() => handleNumber("1")}>
              1
            </CalculatorButton>
            <CalculatorButton size="lg" onClick={() => handleNumber("2")}>
              2
            </CalculatorButton>
            <CalculatorButton size="lg" onClick={() => handleNumber("3")}>
              3
            </CalculatorButton>
            <CalculatorButton variant="operator" size="lg" onClick={() => handleOperator("+")}>
              +
            </CalculatorButton>

            {/* Row 5 */}
            <CalculatorButton size="lg" onClick={() => handleNumber("0")} className="col-span-2">
              0
            </CalculatorButton>
            <CalculatorButton size="lg" onClick={() => handleNumber(".")}>
              .
            </CalculatorButton>
            <CalculatorButton variant="equals" size="lg" onClick={handleEquals}>
              =
            </CalculatorButton>
          </div>
        </div>
      </div>
    </div>
  )
}
