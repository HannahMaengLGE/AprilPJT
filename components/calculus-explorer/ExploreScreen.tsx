"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { FunctionGraph } from "./FunctionGraph"
import { InfoPanel } from "./InfoPanel"
import { StepPanel } from "./StepPanel"
import { useExploreProgress } from "@/hooks/useExploreProgress"
import { SCENARIOS } from "@/lib/calculus-explorer"
import type { ScenarioId } from "@/types/calculus-explorer"
import { ArrowLeft } from "lucide-react"

interface ExploreScreenProps {
  scenarioId: ScenarioId
  onBack: () => void
  onStepComplete?: (step: number) => void
  onAllComplete?: () => void
}

export function ExploreScreen({
  scenarioId,
  onBack,
  onStepComplete,
  onAllComplete,
}: ExploreScreenProps) {
  const scenario = SCENARIOS[scenarioId]
  const [x, setX] = useState(scenario.initialX)
  const [slope, setSlope] = useState<number | null>(null)
  const [hasStarted, setHasStarted] = useState(false)

  const progress = useExploreProgress({ scenarioId })

  const handleXChange = useCallback((newX: number) => {
    setX(newX)
    setHasStarted(true)
  }, [])

  const handleSlopeChange = useCallback((newSlope: number) => {
    setSlope(newSlope)
    progress.checkCondition(newSlope)
  }, [progress])

  const handleNextStep = useCallback(() => {
    if (progress.isLastStep && progress.isCurrentStepCompleted) {
      if (scenarioId === "tank") {
        onAllComplete?.()
      } else {
        onAllComplete?.()
      }
    } else {
      progress.nextStep()
      onStepComplete?.(progress.currentStep + 1)
    }
  }, [progress, scenarioId, onStepComplete, onAllComplete])

  const currentStepObj = scenario.steps[progress.currentStep - 1]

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
            시나리오 {scenarioId === "car" ? "1" : "2"} · {progress.currentStep}/5단계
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

          <StepPanel
            scenario={scenario}
            currentStep={progress.currentStep}
            completedSteps={progress.completedSteps}
            discoveryMessage={progress.discoveryMessage}
            isCurrentStepCompleted={progress.isCurrentStepCompleted}
            onNextStep={handleNextStep}
          />
        </div>
      </div>
    </div>
  )
}
