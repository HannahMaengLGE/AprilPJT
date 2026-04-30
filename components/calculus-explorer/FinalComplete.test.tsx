import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { FinalComplete } from "./FinalComplete"

describe("FinalComplete", () => {
  const mockOnHome = vi.fn()

  it("displays completion message", () => {
    render(<FinalComplete onHome={mockOnHome} />)

    expect(screen.getByText(/모든 탐구를 완료했습니다!/)).toBeInTheDocument()
  })

  it("displays '미분' concept title", () => {
    const { container } = render(<FinalComplete onHome={mockOnHome} />)

    const titleElement = container.querySelector(".text-3xl.font-bold")
    expect(titleElement?.textContent).toBe("미분")
  })

  it("displays differentiation concept explanation", () => {
    render(<FinalComplete onHome={mockOnHome} />)

    expect(
      screen.getByText(/함수의 한 점에서 순간 변화율/)
    ).toBeInTheDocument()
  })

  it("displays mathematical formula", () => {
    render(<FinalComplete onHome={mockOnHome} />)

    expect(screen.getByText(/f'\(x\)/)).toBeInTheDocument()
  })

  it("displays common discoveries between scenarios", () => {
    render(<FinalComplete onHome={mockOnHome} />)

    expect(screen.getByText(/롤러코스터/)).toBeInTheDocument()
    expect(screen.getByText(/물탱크/)).toBeInTheDocument()
    expect(screen.getByText(/접선 기울기/)).toBeInTheDocument()
  })

  it("displays home button", () => {
    render(<FinalComplete onHome={mockOnHome} />)

    const homeButton = screen.getByRole("button", { name: /홈으로 돌아가기/ })
    expect(homeButton).toBeInTheDocument()
  })

  it("shows star icon", () => {
    const { container } = render(<FinalComplete onHome={mockOnHome} />)

    const svg = container.querySelector("svg")
    expect(svg).toBeInTheDocument()
  })
})
