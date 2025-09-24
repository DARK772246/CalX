"use client"

import { useState, useCallback } from "react"
import { CalculatorButton } from "./calculator-button"
import { CalculatorDisplay } from "./calculator-display"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { History, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

interface CalculatorState {
  currentInput: string
  equation: string
  result: string
  operator: string | null
  previousValue: string
  isScientific: boolean
  history: string[]
}

export function ScientificCalculator({ className }: { className?: string }) {
  const [state, setState] = useState<CalculatorState>({
    currentInput: "0",
    equation: "",
    result: "0",
    operator: null,
    previousValue: "",
    isScientific: false,
    history: [],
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

  const toggleScientific = useCallback(() => {
    updateState({ isScientific: !state.isScientific })
  }, [state.isScientific, updateState])

  return (
    <div className={cn("max-w-md mx-auto bg-card rounded-3xl p-6 shadow-2xl", className)}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setShowHistory(!showHistory)}
            variant="ghost"
            size="sm"
            className="rounded-full w-10 h-10 p-0"
          >
            <History className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0">
            <Settings className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={toggleScientific}
            variant={state.isScientific ? "default" : "outline"}
            size="sm"
            className="text-xs px-3 py-1 rounded-full"
          >
            {state.isScientific ? "Basic" : "Scientific"}
          </Button>
          <ThemeToggle />
        </div>
      </div>

      {/* Display */}
      <CalculatorDisplay currentInput={state.currentInput} equation={state.equation} result={state.result} />

      {/* History Panel */}
      {showHistory && (
        <div className="bg-muted rounded-2xl p-4 mb-6 max-h-32 overflow-y-auto slide-up">
          <h3 className="text-sm font-medium mb-2 opacity-60">History</h3>
          {state.history.length === 0 ? (
            <p className="text-sm opacity-40">No calculations yet</p>
          ) : (
            <div className="space-y-1">
              {state.history.slice(-5).map((calc, index) => (
                <div key={index} className="text-xs font-mono opacity-60">
                  {calc}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Scientific Functions Row */}
      {state.isScientific && (
        <div className="grid grid-cols-5 gap-3 mb-4">
          <CalculatorButton variant="operator" size="sm" onClick={() => handleScientific("sin")}>
            sin
          </CalculatorButton>
          <CalculatorButton variant="operator" size="sm" onClick={() => handleScientific("cos")}>
            cos
          </CalculatorButton>
          <CalculatorButton variant="operator" size="sm" onClick={() => handleScientific("tan")}>
            tan
          </CalculatorButton>
          <CalculatorButton variant="operator" size="sm" onClick={() => handleScientific("log")}>
            log
          </CalculatorButton>
          <CalculatorButton variant="operator" size="sm" onClick={() => handleScientific("ln")}>
            ln
          </CalculatorButton>
        </div>
      )}

      {/* Scientific Functions Row 2 */}
      {state.isScientific && (
        <div className="grid grid-cols-5 gap-3 mb-4">
          <CalculatorButton variant="operator" size="sm" onClick={() => handleScientific("√")}>
            √
          </CalculatorButton>
          <CalculatorButton variant="operator" size="sm" onClick={() => handleOperator("^")}>
            x^y
          </CalculatorButton>
          <CalculatorButton variant="operator" size="sm" onClick={() => handleScientific("!")}>
            x!
          </CalculatorButton>
          <CalculatorButton variant="operator" size="sm" onClick={() => handleScientific("π")}>
            π
          </CalculatorButton>
          <CalculatorButton variant="operator" size="sm" onClick={() => handleScientific("e")}>
            e
          </CalculatorButton>
        </div>
      )}

      {/* Main Keypad */}
      <div className="grid grid-cols-4 gap-4">
        {/* Row 1 */}
        <CalculatorButton variant="special" onClick={handleClear}>
          AC
        </CalculatorButton>
        <CalculatorButton variant="special" onClick={() => {}}>
          ±
        </CalculatorButton>
        <CalculatorButton variant="special" onClick={() => {}}>
          %
        </CalculatorButton>
        <CalculatorButton variant="operator" onClick={() => handleOperator("÷")}>
          ÷
        </CalculatorButton>

        {/* Row 2 */}
        <CalculatorButton onClick={() => handleNumber("7")}>7</CalculatorButton>
        <CalculatorButton onClick={() => handleNumber("8")}>8</CalculatorButton>
        <CalculatorButton onClick={() => handleNumber("9")}>9</CalculatorButton>
        <CalculatorButton variant="operator" onClick={() => handleOperator("×")}>
          ×
        </CalculatorButton>

        {/* Row 3 */}
        <CalculatorButton onClick={() => handleNumber("4")}>4</CalculatorButton>
        <CalculatorButton onClick={() => handleNumber("5")}>5</CalculatorButton>
        <CalculatorButton onClick={() => handleNumber("6")}>6</CalculatorButton>
        <CalculatorButton variant="operator" onClick={() => handleOperator("−")}>
          −
        </CalculatorButton>

        {/* Row 4 */}
        <CalculatorButton onClick={() => handleNumber("1")}>1</CalculatorButton>
        <CalculatorButton onClick={() => handleNumber("2")}>2</CalculatorButton>
        <CalculatorButton onClick={() => handleNumber("3")}>3</CalculatorButton>
        <CalculatorButton variant="operator" onClick={() => handleOperator("+")}>
          +
        </CalculatorButton>

        {/* Row 5 */}
        <CalculatorButton onClick={() => handleNumber("0")} className="col-span-2">
          0
        </CalculatorButton>
        <CalculatorButton onClick={() => handleNumber(".")}>.</CalculatorButton>
        <CalculatorButton variant="equals" onClick={handleEquals}>
          =
        </CalculatorButton>
      </div>
    </div>
  )
}
