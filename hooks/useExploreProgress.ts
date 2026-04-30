import { useState, useCallback } from "react"
import { isConditionMet } from "@/lib/calculus-explorer"
import type { Scenario, ScenarioId } from "@/types/calculus-explorer"
import { SCENARIOS } from "@/lib/calculus-explorer"

interface UseExploreProgressProps {
  scenarioId: ScenarioId
  scenario?: Scenario
}

export function useExploreProgress({ scenarioId, scenario: scenarioOverride }: UseExploreProgressProps) {
  const scenario = scenarioOverride ?? SCENARIOS[scenarioId]
  const [currentStep, setCurrentStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set([]))
  const [discoveryMessage, setDiscoveryMessage] = useState<string | null>(null)

  const currentStepObj = scenario.steps[currentStep - 1]

  const checkCondition = useCallback(
    (slope: number) => {
      if (!currentStepObj || completedSteps.has(currentStep)) {
        return
      }

      const condition = currentStepObj.condition
      if (isConditionMet(condition, slope)) {
        setCompletedSteps((prev) => new Set([...prev, currentStep]))
        setDiscoveryMessage(currentStepObj.discoveryMessage)
      }
    },
    [currentStep, currentStepObj, completedSteps]
  )

  const nextStep = useCallback(() => {
    setDiscoveryMessage(null)
    if (currentStep < scenario.steps.length) {
      setCurrentStep((prev) => prev + 1)
    }
  }, [currentStep, scenario.steps.length])

  const reset = useCallback(() => {
    setCurrentStep(1)
    setCompletedSteps(new Set([]))
    setDiscoveryMessage(null)
  }, [])

  const isCurrentStepCompleted = completedSteps.has(currentStep)
  const isLastStep = currentStep === scenario.steps.length
  const isAllComplete = completedSteps.size === scenario.steps.length

  return {
    currentStep,
    completedSteps,
    discoveryMessage,
    checkCondition,
    nextStep,
    reset,
    isCurrentStepCompleted,
    isLastStep,
    isAllComplete,
    scenario,
  }
}
