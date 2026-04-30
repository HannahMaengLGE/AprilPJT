import { describe, expect, it, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { FunctionSelector } from "./FunctionSelector"
import { CAR_VARIANTS } from "@/lib/calculus-explorer"

const variants = Object.values(CAR_VARIANTS)

describe("FunctionSelector", () => {
  it("renders all variants as radio buttons", () => {
    render(
      <FunctionSelector
        variants={variants}
        selectedId="standard"
        onChange={vi.fn()}
      />
    )

    expect(screen.getByLabelText(/가속 \(y = x²\)/)).toBeInTheDocument()
    expect(screen.getByLabelText(/가속 후 감속/)).toBeInTheDocument()
    expect(screen.getByLabelText(/감속 \(y = -x² \+ 4x\)/)).toBeInTheDocument()
  })

  it("marks selected variant as checked", () => {
    render(
      <FunctionSelector
        variants={variants}
        selectedId="accel-decel"
        onChange={vi.fn()}
      />
    )

    const selected = screen.getByLabelText(/가속 후 감속/)
    expect(selected).toHaveAttribute("aria-checked", "true")
  })

  it("calls onChange when a different variant is clicked", () => {
    const onChange = vi.fn()
    render(
      <FunctionSelector
        variants={variants}
        selectedId="standard"
        onChange={onChange}
      />
    )

    const decelOption = screen.getByLabelText(/감속 \(y = -x² \+ 4x\)/)
    fireEvent.click(decelOption)

    expect(onChange).toHaveBeenCalledWith("decel")
  })

  it("displays the section title", () => {
    render(
      <FunctionSelector
        variants={variants}
        selectedId="standard"
        onChange={vi.fn()}
      />
    )

    expect(screen.getByText(/차의 속도 프로필 선택/)).toBeInTheDocument()
  })
})
