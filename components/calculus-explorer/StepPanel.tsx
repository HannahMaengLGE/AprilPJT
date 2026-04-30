"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Scenario } from "@/types/calculus-explorer"

interface StepPanelProps {
  scenario: Scenario
  currentStep: number
  completedSteps: Set<number>
  discoveryMessage: string | null
  isCurrentStepCompleted: boolean
  onNextStep: () => void
}

export function StepPanel({
  scenario,
  currentStep,
  completedSteps,
  discoveryMessage,
  isCurrentStepCompleted,
  onNextStep,
}: StepPanelProps) {
  const currentStepObj = scenario.steps[currentStep - 1]

  return (
    <Card className="p-4 flex-1 flex flex-col">
      <p className="text-xs mb-2 text-muted-foreground font-bold">진행 상황</p>
      <div className="space-y-2 flex-1">
        {scenario.steps.map((step) => (
          <div key={step.id} className="flex items-start gap-2 text-xs">
            <div
              className={`flex items-center justify-center w-5 h-5 rounded-full border flex-shrink-0 mt-0.5 ${
                completedSteps.has(step.id)
                  ? "bg-foreground text-background"
                  : step.id === currentStep
                  ? "border-foreground border-2"
                  : "border-border"
              }`}
            >
              {completedSteps.has(step.id) && "✓"}
              {!completedSteps.has(step.id) && step.id === currentStep && (
                <span className="font-bold">{step.id}</span>
              )}
              {!completedSteps.has(step.id) && step.id !== currentStep && step.id}
            </div>
            <span
              className={`leading-relaxed ${
                step.id === currentStep ? "font-bold" : "text-muted-foreground"
              }`}
            >
              {step.question}
            </span>
          </div>
        ))}
      </div>

      {/* Discovery message */}
      {discoveryMessage && (
        <div className="mt-4 border border-dashed border-foreground rounded p-3 bg-background">
          <p className="font-bold text-sm mb-1">발견!</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {discoveryMessage}
          </p>
        </div>
      )}

      <Button
        onClick={onNextStep}
        disabled={!isCurrentStepCompleted}
        className="w-full mt-4"
        variant={isCurrentStepCompleted ? "default" : "secondary"}
      >
        다음 단계 →
      </Button>
    </Card>
  )
}
