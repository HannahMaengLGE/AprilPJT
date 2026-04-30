import { useState, useCallback, useEffect } from "react"
import { isConditionMet } from "@/lib/calculus-explorer"
import type { ScenarioId } from "@/types/calculus-explorer"
import { SCENARIOS } from "@/lib/calculus-explorer"

interface UseExploreProgressProps {
  scenarioId: ScenarioId
}

export function useExploreProgress({ scenarioId }: UseExploreProgressProps) {
  const scenario = SCENARIOS[scenarioId]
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

  const isCurrentStepCompleted = completedSteps.has(currentStep)
  const isLastStep = currentStep === scenario.steps.length
  const isAllComplete = completedSteps.size === scenario.steps.length

  return {
    currentStep,
    completedSteps,
    discoveryMessage,
    checkCondition,
    nextStep,
    isCurrentStepCompleted,
    isLastStep,
    isAllComplete,
    scenario,
  }
}
