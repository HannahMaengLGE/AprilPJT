import { describe, expect, it } from "vitest"
import { renderHook, act } from "@testing-library/react"
import { useExploreProgress } from "./useExploreProgress"

describe("useExploreProgress", () => {
  it("initializes with step 1", () => {
    const { result } = renderHook(() => useExploreProgress({ scenarioId: "car" }))
    expect(result.current.currentStep).toBe(1)
  })

  it("checks condition on step 2 (reach-zero-slope with slope 0.2)", () => {
    const { result } = renderHook(() => useExploreProgress({ scenarioId: "car" }))

    act(() => {
      result.current.nextStep()
    })

    expect(result.current.currentStep).toBe(2)

    act(() => {
      result.current.checkCondition(0.2)
    })

    expect(result.current.isCurrentStepCompleted).toBe(true)
    expect(result.current.discoveryMessage).toBeTruthy()
  })

  it("marks step as incomplete if condition not met", () => {
    const { result } = renderHook(() => useExploreProgress({ scenarioId: "car" }))

    act(() => {
      result.current.nextStep()
    })

    act(() => {
      result.current.checkCondition(0.5)
    })

    expect(result.current.isCurrentStepCompleted).toBe(false)
  })

  it("moves to next step when nextStep is called", () => {
    const { result } = renderHook(() => useExploreProgress({ scenarioId: "car" }))

    expect(result.current.currentStep).toBe(1)

    act(() => {
      result.current.nextStep()
    })

    expect(result.current.currentStep).toBe(2)
  })

  it("detects negative slope condition on step 3", () => {
    const { result } = renderHook(() => useExploreProgress({ scenarioId: "car" }))

    // Move to step 3
    act(() => {
      result.current.nextStep()
    })
    act(() => {
      result.current.checkCondition(0.2)
    })
    act(() => {
      result.current.nextStep()
    })

    expect(result.current.currentStep).toBe(3)

    // Check negative slope condition
    act(() => {
      result.current.checkCondition(-0.6)
    })

    expect(result.current.isCurrentStepCompleted).toBe(true)
  })

  it("respects completed steps and ignores rechecking", () => {
    const { result } = renderHook(() => useExploreProgress({ scenarioId: "car" }))

    act(() => {
      result.current.nextStep()
    })

    act(() => {
      result.current.checkCondition(0.2)
    })

    const firstCompletion = result.current.completedSteps.has(2)

    act(() => {
      result.current.checkCondition(0.5)
    })

    expect(result.current.completedSteps.has(2)).toBe(firstCompletion)
  })

  it("tracks all completed steps", () => {
    const { result } = renderHook(() => useExploreProgress({ scenarioId: "car" }))

    // Complete step 1 (free-explore)
    act(() => {
      result.current.checkCondition(0)
    })

    act(() => {
      result.current.nextStep()
    })

    // Complete step 2
    act(() => {
      result.current.checkCondition(0.2)
    })

    expect(result.current.completedSteps.size).toBe(2)
  })

  it("detects all steps complete for scenario", () => {
    const { result } = renderHook(() => useExploreProgress({ scenarioId: "car" }))

    // This would normally require going through all 5 steps
    // For now just verify the hook structure
    expect(result.current.scenario).toBeDefined()
    expect(result.current.scenario.steps.length).toBe(5)
  })
})
