import { describe, expect, it, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { FunctionSelector } from "./FunctionSelector"
import { CAR_VARIANTS } from "@/lib/calculus-explorer"

const variants = Object.values(CAR_VARIANTS)

describe("FunctionSelector", () => {
  it("renders all variants as radio buttons", () => {
    render(
      <FunctionSelector
        title="트랙 모양 선택"
        variants={variants}
        selectedId="standard"
        onChange={vi.fn()}
      />
    )

    expect(screen.getByLabelText(/U자 계곡/)).toBeInTheDocument()
    expect(screen.getByLabelText(/비대칭 계곡/)).toBeInTheDocument()
    expect(screen.getByLabelText(/산 모양/)).toBeInTheDocument()
  })

  it("marks selected variant as checked", () => {
    render(
      <FunctionSelector
        title="트랙 모양 선택"
        variants={variants}
        selectedId="accel-decel"
        onChange={vi.fn()}
      />
    )

    const selected = screen.getByLabelText(/비대칭 계곡/)
    expect(selected).toHaveAttribute("aria-checked", "true")
  })

  it("calls onChange when a different variant is clicked", () => {
    const onChange = vi.fn()
    render(
      <FunctionSelector
        title="트랙 모양 선택"
        variants={variants}
        selectedId="standard"
        onChange={onChange}
      />
    )

    const decelOption = screen.getByLabelText(/산 모양/)
    fireEvent.click(decelOption)

    expect(onChange).toHaveBeenCalledWith("decel")
  })

  it("displays the section title", () => {
    render(
      <FunctionSelector
        title="트랙 모양 선택"
        variants={variants}
        selectedId="standard"
        onChange={vi.fn()}
      />
    )

    expect(screen.getByText(/트랙 모양 선택/)).toBeInTheDocument()
  })
})
