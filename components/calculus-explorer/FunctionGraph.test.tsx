import { describe, expect, it, vi } from "vitest"
import { render } from "@testing-library/react"
import { FunctionGraph } from "./FunctionGraph"
import { SCENARIOS } from "@/lib/calculus-explorer"
import userEvent from "@testing-library/user-event"

describe("FunctionGraph", () => {
  const mockOnXChange = vi.fn()
  const mockOnSlopeChange = vi.fn()

  it("renders SVG with polyline curve", () => {
    const { container } = render(
      <FunctionGraph
        scenario={SCENARIOS.car}
        x={1.5}
        onXChange={mockOnXChange}
        onSlopeChange={mockOnSlopeChange}
      />
    )

    const polyline = container.querySelector("polyline")
    expect(polyline).toBeInTheDocument()
  })

  it("renders draggable circle point", () => {
    const { container } = render(
      <FunctionGraph
        scenario={SCENARIOS.car}
        x={1.5}
        onXChange={mockOnXChange}
        onSlopeChange={mockOnSlopeChange}
      />
    )

    const circle = container.querySelector("circle")
    expect(circle).toBeInTheDocument()
    expect(circle).toHaveAttribute("r", "7")
  })

  it("calls onSlopeChange with correct value at x=1.5", () => {
    render(
      <FunctionGraph
        scenario={SCENARIOS.car}
        x={1.5}
        onXChange={mockOnXChange}
        onSlopeChange={mockOnSlopeChange}
      />
    )

    expect(mockOnSlopeChange).toHaveBeenCalledWith(3)
  })

  it("calls onSlopeChange with 0.0 at x=0", () => {
    render(
      <FunctionGraph
        scenario={SCENARIOS.car}
        x={0}
        onXChange={mockOnXChange}
        onSlopeChange={mockOnSlopeChange}
      />
    )

    expect(mockOnSlopeChange).toHaveBeenCalledWith(0)
  })

  it("calls onSlopeChange with negative value at negative x", () => {
    render(
      <FunctionGraph
        scenario={SCENARIOS.car}
        x={-1.5}
        onXChange={mockOnXChange}
        onSlopeChange={mockOnSlopeChange}
      />
    )

    expect(mockOnSlopeChange).toHaveBeenCalledWith(-3)
  })

  it("calls onSlopeChange when x prop changes", () => {
    const { rerender } = render(
      <FunctionGraph
        scenario={SCENARIOS.car}
        x={1.5}
        onXChange={mockOnXChange}
        onSlopeChange={mockOnSlopeChange}
      />
    )

    mockOnSlopeChange.mockClear()

    rerender(
      <FunctionGraph
        scenario={SCENARIOS.car}
        x={2}
        onXChange={mockOnXChange}
        onSlopeChange={mockOnSlopeChange}
      />
    )

    expect(mockOnSlopeChange).toHaveBeenCalledWith(4)
  })

  it("renders tangent line element", () => {
    const { container } = render(
      <FunctionGraph
        scenario={SCENARIOS.car}
        x={1.5}
        onXChange={mockOnXChange}
        onSlopeChange={mockOnSlopeChange}
      />
    )

    const lines = container.querySelectorAll("line")
    expect(lines.length).toBeGreaterThanOrEqual(3) // axes + tangent
  })

  it("works with tank scenario (√x)", () => {
    render(
      <FunctionGraph
        scenario={SCENARIOS.tank}
        x={4}
        onXChange={mockOnXChange}
        onSlopeChange={mockOnSlopeChange}
      />
    )

    expect(mockOnSlopeChange).toHaveBeenCalledWith(0.3)
  })
})
