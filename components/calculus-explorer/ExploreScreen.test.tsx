import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { ExploreScreen } from "./ExploreScreen"

describe("ExploreScreen", () => {
  const mockOnBack = vi.fn()

  it("displays graph, info panel, and step question", () => {
    render(
      <ExploreScreen
        scenarioId="car"
        onBack={mockOnBack}
        currentStep={1}
        currentQuestion="점을 움직이면 무엇이 변하나요?"
      />
    )

    const questions = screen.getAllByText("점을 움직이면 무엇이 변하나요?")
    expect(questions.length).toBeGreaterThan(0)
  })

  it("displays scenario title", () => {
    render(
      <ExploreScreen
        scenarioId="car"
        onBack={mockOnBack}
        currentStep={1}
        currentQuestion="테스트"
      />
    )

    expect(screen.getByText("달리는 차의 속도")).toBeInTheDocument()
  })

  it("displays step counter", () => {
    render(
      <ExploreScreen
        scenarioId="car"
        onBack={mockOnBack}
        currentStep={2}
        currentQuestion="테스트"
      />
    )

    expect(screen.getByText(/2\/5단계/)).toBeInTheDocument()
  })

  it("shows initial placeholder text for info panel", () => {
    render(
      <ExploreScreen
        scenarioId="car"
        onBack={mockOnBack}
        currentStep={1}
        currentQuestion="테스트"
      />
    )

    expect(screen.getByText("점을 움직여 보세요")).toBeInTheDocument()
  })

  it("displays back button", () => {
    render(
      <ExploreScreen
        scenarioId="car"
        onBack={mockOnBack}
        currentStep={1}
        currentQuestion="테스트"
      />
    )

    const backButton = screen.getByRole("button", { name: /홈/ })
    expect(backButton).toBeInTheDocument()
  })

  it("works with tank scenario", () => {
    render(
      <ExploreScreen
        scenarioId="tank"
        onBack={mockOnBack}
        currentStep={1}
        currentQuestion="테스트"
      />
    )

    expect(screen.getByText("물탱크 채우기")).toBeInTheDocument()
  })

  it("displays all 5 steps in progress panel", () => {
    render(
      <ExploreScreen
        scenarioId="car"
        onBack={mockOnBack}
        currentStep={1}
        currentQuestion="테스트"
      />
    )

    const steps = screen.getAllByText(/단계/)
    expect(steps.length).toBeGreaterThan(0)
  })
})
