"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { FunctionGraph } from "./FunctionGraph"
import { InfoPanel } from "./InfoPanel"
import { SCENARIOS } from "@/lib/calculus-explorer"
import type { ScenarioId } from "@/types/calculus-explorer"
import { ArrowLeft } from "lucide-react"

interface ExploreScreenProps {
  scenarioId: ScenarioId
  onBack: () => void
  currentStep: number
  currentQuestion: string
}

export function ExploreScreen({
  scenarioId,
  onBack,
  currentStep,
  currentQuestion,
}: ExploreScreenProps) {
  const scenario = SCENARIOS[scenarioId]
  const [x, setX] = useState(scenario.initialX)
  const [slope, setSlope] = useState<number | null>(null)
  const [hasStarted, setHasStarted] = useState(false)

  const handleXChange = useCallback((newX: number) => {
    setX(newX)
    setHasStarted(true)
  }, [])

  const handleSlopeChange = useCallback((newSlope: number) => {
    setSlope(newSlope)
  }, [])

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          onClick={onBack}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-3 w-3" />
          홈
        </Button>
        <div>
          <p className="text-xs text-muted-foreground">
            시나리오 {scenarioId === "car" ? "1" : "2"} · {currentStep}/5단계
          </p>
          <p className="font-bold">{scenario.title}</p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col gap-4 md:flex-row">
        {/* Graph */}
        <div className="md:w-1/2">
          <FunctionGraph
            scenario={scenario}
            x={x}
            onXChange={handleXChange}
            onSlopeChange={handleSlopeChange}
          />
        </div>

        {/* Right panel */}
        <div className="flex flex-1 flex-col gap-3">
          <InfoPanel slope={slope} x={x} hasStarted={hasStarted} />

          <Card className="p-4">
            <p className="text-xs font-bold mb-2">{currentStep}단계</p>
            <p className="text-sm leading-relaxed">{currentQuestion}</p>
          </Card>

          <Card className="p-4 flex-1">
            <p className="text-xs mb-2 text-muted-foreground font-bold">진행 상황</p>
            <div className="space-y-2">
              {/* Placeholder for step progress */}
              {[1, 2, 3, 4, 5].map((step) => (
                <div key={step} className="flex items-center gap-2 text-xs">
                  <div
                    className={`flex items-center justify-center w-5 h-5 rounded-full border ${
                      step < currentStep
                        ? "bg-foreground text-background"
                        : step === currentStep
                        ? "border-foreground border-2"
                        : "border-border"
                    }`}
                  >
                    {step < currentStep && "✓"}
                    {step === currentStep && <span className="font-bold">{step}</span>}
                    {step > currentStep && step}
                  </div>
                  <span
                    className={
                      step === currentStep ? "font-bold" : "text-muted-foreground"
                    }
                  >
                    {scenario.steps[step - 1]?.question}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
