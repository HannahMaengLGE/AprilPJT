import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { ScenarioComplete } from "./ScenarioComplete"

describe("ScenarioComplete", () => {
  const mockOnHome = vi.fn()

  it("displays completion title for scenario 1", () => {
    render(<ScenarioComplete scenarioId="car" onHome={mockOnHome} />)

    expect(screen.getByText(/시나리오 1 완료/)).toBeInTheDocument()
  })

  it("displays completion title for scenario 2", () => {
    render(<ScenarioComplete scenarioId="tank" onHome={mockOnHome} />)

    expect(screen.getByText(/시나리오 2 완료/)).toBeInTheDocument()
  })

  it("displays scenario title in subtitle", () => {
    render(<ScenarioComplete scenarioId="car" onHome={mockOnHome} />)

    expect(screen.getByText(/달리는 차의 속도/)).toBeInTheDocument()
  })

  it("displays all summaries", () => {
    render(<ScenarioComplete scenarioId="car" onHome={mockOnHome} />)

    expect(
      screen.getByText(/점을 이동할 때 접선의 기울기가 변한다/)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/기울기가 0인 지점이 존재한다/)
    ).toBeInTheDocument()
  })

  it("displays home button", () => {
    render(<ScenarioComplete scenarioId="car" onHome={mockOnHome} />)

    const homeButton = screen.getByRole("button", { name: /홈으로 돌아가기/ })
    expect(homeButton).toBeInTheDocument()
  })

  it("shows checkmark icon", () => {
    const { container } = render(
      <ScenarioComplete scenarioId="car" onHome={mockOnHome} />
    )

    const svg = container.querySelector("svg")
    expect(svg).toBeInTheDocument()
  })

  it("displays discovery summaries for tank scenario", () => {
    render(<ScenarioComplete scenarioId="tank" onHome={mockOnHome} />)

    expect(screen.getByText(/점을 이동할 때 접선의 기울기가 변한다/)).toBeInTheDocument()
  })
})
