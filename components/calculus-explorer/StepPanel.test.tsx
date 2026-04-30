import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { StepPanel } from "./StepPanel"
import { SCENARIOS } from "@/lib/calculus-explorer"

describe("StepPanel", () => {
  const mockOnNextStep = vi.fn()

  it("renders with initial state (no completed steps)", () => {
    render(
      <StepPanel
        scenario={SCENARIOS.car}
        currentStep={1}
        completedSteps={new Set()}
        discoveryMessage={null}
        isCurrentStepCompleted={false}
        onNextStep={mockOnNextStep}
      />
    )

    expect(screen.getByText("진행 상황")).toBeInTheDocument()
  })

  it("shows 'next step' button as disabled when condition not met", () => {
    render(
      <StepPanel
        scenario={SCENARIOS.car}
        currentStep={1}
        completedSteps={new Set()}
        discoveryMessage={null}
        isCurrentStepCompleted={false}
        onNextStep={mockOnNextStep}
      />
    )

    const nextButton = screen.getByRole("button", { name: /다음 단계/ })
    expect(nextButton).toBeDisabled()
  })

  it("shows 'next step' button as enabled when condition met", () => {
    render(
      <StepPanel
        scenario={SCENARIOS.car}
        currentStep={1}
        completedSteps={new Set()}
        discoveryMessage={null}
        isCurrentStepCompleted={true}
        onNextStep={mockOnNextStep}
      />
    )

    const nextButton = screen.getByRole("button", { name: /다음 단계/ })
    expect(nextButton).not.toBeDisabled()
  })

  it("displays discovery message when provided", () => {
    const discoveryMsg = "발견! 기울기가 0인 지점을 찾았어요."

    render(
      <StepPanel
        scenario={SCENARIOS.car}
        currentStep={2}
        completedSteps={new Set([1])}
        discoveryMessage={discoveryMsg}
        isCurrentStepCompleted={true}
        onNextStep={mockOnNextStep}
      />
    )

    expect(screen.getByText("발견!")).toBeInTheDocument()
    expect(screen.getByText(discoveryMsg)).toBeInTheDocument()
  })

  it("shows completed steps with checkmark", () => {
    render(
      <StepPanel
        scenario={SCENARIOS.car}
        currentStep={2}
        completedSteps={new Set([1])}
        discoveryMessage={null}
        isCurrentStepCompleted={false}
        onNextStep={mockOnNextStep}
      />
    )

    const checkmarks = screen.getAllByText("✓")
    expect(checkmarks.length).toBeGreaterThan(0)
  })

  it("highlights current step with bold text", () => {
    const { container } = render(
      <StepPanel
        scenario={SCENARIOS.car}
        currentStep={2}
        completedSteps={new Set([1])}
        discoveryMessage={null}
        isCurrentStepCompleted={false}
        onNextStep={mockOnNextStep}
      />
    )

    const boldElements = container.querySelectorAll(".font-bold")
    expect(boldElements.length).toBeGreaterThan(0)
  })

  it("displays all 5 steps", () => {
    const { container } = render(
      <StepPanel
        scenario={SCENARIOS.car}
        currentStep={1}
        completedSteps={new Set()}
        discoveryMessage={null}
        isCurrentStepCompleted={false}
        onNextStep={mockOnNextStep}
      />
    )

    const stepDots = container.querySelectorAll(".rounded-full")
    expect(stepDots.length).toBeGreaterThanOrEqual(5)
  })

  it("works with tank scenario", () => {
    render(
      <StepPanel
        scenario={SCENARIOS.tank}
        currentStep={1}
        completedSteps={new Set()}
        discoveryMessage={null}
        isCurrentStepCompleted={false}
        onNextStep={mockOnNextStep}
      />
    )

    const firstQuestion = screen.getByText(SCENARIOS.tank.steps[0].question)
    expect(firstQuestion).toBeInTheDocument()
  })
})
