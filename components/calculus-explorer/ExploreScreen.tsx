"use client"

import { useState, useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { FunctionGraph } from "./FunctionGraph"
import { InfoPanel } from "./InfoPanel"
import { StepPanel } from "./StepPanel"
import { FunctionSelector } from "./FunctionSelector"
import { useExploreProgress } from "@/hooks/useExploreProgress"
import { CAR_VARIANTS, SCENARIOS, TANK_VARIANTS } from "@/lib/calculus-explorer"
import type {
  CarVariantId,
  Scenario,
  ScenarioId,
  TankVariantId,
} from "@/types/calculus-explorer"
import { ArrowLeft } from "lucide-react"

interface ExploreScreenProps {
  scenarioId: ScenarioId
  onBack: () => void
  onStepComplete?: (step: number) => void
  onAllComplete?: () => void
}

function buildCarScenario(variantId: CarVariantId): Scenario {
  const variant = CAR_VARIANTS[variantId]
  const baseScenario = SCENARIOS.car
  return {
    ...baseScenario,
    fn: variant.fn,
    derivative: variant.derivative,
    domain: variant.domain,
    initialX: variant.initialX,
    steps: baseScenario.steps.map((step) => {
      if (step.id === 4) {
        return {
          ...step,
          condition: {
            type: "reach-slope-below",
            threshold: variant.step4Threshold,
          },
        }
      }
      return step
    }),
  }
}

function buildTankScenario(variantId: TankVariantId): Scenario {
  const variant = TANK_VARIANTS[variantId]
  const baseScenario = SCENARIOS.tank
  return {
    ...baseScenario,
    fn: variant.fn,
    derivative: variant.derivative,
    domain: variant.domain,
    initialX: variant.initialX,
    steps: baseScenario.steps.map((step) => {
      if (step.id === 2) {
        return {
          ...step,
          condition: {
            type: "reach-slope-above",
            threshold: variant.step2Threshold,
          },
        }
      }
      if (step.id === 3) {
        return {
          ...step,
          condition: {
            type: "reach-slope-below",
            threshold: variant.step3Threshold,
          },
        }
      }
      if (step.id === 4) {
        return {
          ...step,
          condition: {
            type: "reach-slope-below",
            threshold: variant.step4Threshold,
          },
        }
      }
      return step
    }),
  }
}

export function ExploreScreen({
  scenarioId,
  onBack,
  onStepComplete,
  onAllComplete,
}: ExploreScreenProps) {
  const [carVariantId, setCarVariantId] = useState<CarVariantId>("standard")
  const [tankVariantId, setTankVariantId] = useState<TankVariantId>("sqrt")

  const scenario = useMemo<Scenario>(() => {
    if (scenarioId === "car") {
      return buildCarScenario(carVariantId)
    }
    return buildTankScenario(tankVariantId)
  }, [scenarioId, carVariantId, tankVariantId])

  const [x, setX] = useState(scenario.initialX)
  const [slope, setSlope] = useState<number | null>(null)
  const [hasStarted, setHasStarted] = useState(false)

  const progress = useExploreProgress({ scenarioId, scenario })

  const handleXChange = useCallback((newX: number) => {
    setX(newX)
    setHasStarted(true)
  }, [])

  const handleSlopeChange = useCallback((newSlope: number) => {
    setSlope(newSlope)
    progress.checkCondition(newSlope)
  }, [progress])

  const handleCarVariantChange = useCallback(
    (newVariantId: CarVariantId) => {
      const newVariant = CAR_VARIANTS[newVariantId]
      setCarVariantId(newVariantId)
      setX(newVariant.initialX)
      setSlope(null)
      setHasStarted(false)
      progress.reset()
    },
    [progress]
  )

  const handleTankVariantChange = useCallback(
    (newVariantId: TankVariantId) => {
      const newVariant = TANK_VARIANTS[newVariantId]
      setTankVariantId(newVariantId)
      setX(newVariant.initialX)
      setSlope(null)
      setHasStarted(false)
      progress.reset()
    },
    [progress]
  )

  const handleNextStep = useCallback(() => {
    if (progress.isLastStep && progress.isCurrentStepCompleted) {
      onAllComplete?.()
    } else {
      progress.nextStep()
      onStepComplete?.(progress.currentStep + 1)
    }
  }, [progress, onStepComplete, onAllComplete])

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

      {/* Function Selector */}
      {scenarioId === "car" ? (
        <FunctionSelector
          title="트랙 모양 선택"
          variants={Object.values(CAR_VARIANTS)}
          selectedId={carVariantId}
          onChange={handleCarVariantChange}
        />
      ) : (
        <FunctionSelector
          title="물 차오름 곡선 선택"
          variants={Object.values(TANK_VARIANTS)}
          selectedId={tankVariantId}
          onChange={handleTankVariantChange}
        />
      )}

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
