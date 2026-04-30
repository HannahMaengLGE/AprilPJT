import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { HomeScreen } from "./HomeScreen"

describe("HomeScreen", () => {
  it("displays both scenario cards", () => {
    const onStart = vi.fn()
    render(
      <HomeScreen
        unlockedScenarios={new Set(["car"])}
        onStartScenario={onStart}
      />
    )

    expect(screen.getByText("달리는 차의 속도")).toBeInTheDocument()
    expect(screen.getByText("물탱크 채우기")).toBeInTheDocument()
  })

  it("scenario 1 card shows '시작하기' button", () => {
    const onStart = vi.fn()
    render(
      <HomeScreen
        unlockedScenarios={new Set(["car"])}
        onStartScenario={onStart}
      />
    )

    const buttons = screen.getAllByRole("button")
    const startButton = buttons.find((btn) => btn.textContent?.includes("시작하기") && !btn.textContent?.includes("시나리오"))
    expect(startButton).toBeInTheDocument()
  })

  it("scenario 2 card is locked when not in unlockedScenarios", () => {
    const onStart = vi.fn()
    render(
      <HomeScreen
        unlockedScenarios={new Set(["car"])}
        onStartScenario={onStart}
      />
    )

    const lockButton = screen.getByRole("button", { name: /시나리오 1 완료 후 열림/ })
    expect(lockButton).toBeDisabled()
  })

  it("scenario 2 card shows lock icon when locked", () => {
    const onStart = vi.fn()
    const { container } = render(
      <HomeScreen
        unlockedScenarios={new Set(["car"])}
        onStartScenario={onStart}
      />
    )

    const lockSvg = container.querySelector("svg")
    expect(lockSvg).toBeInTheDocument()
  })

  it("scenario 2 card unlocks when in unlockedScenarios", () => {
    const onStart = vi.fn()
    const { rerender } = render(
      <HomeScreen
        unlockedScenarios={new Set(["car"])}
        onStartScenario={onStart}
      />
    )

    rerender(
      <HomeScreen
        unlockedScenarios={new Set(["car", "tank"])}
        onStartScenario={onStart}
      />
    )

    const buttons = screen.getAllByRole("button")
    const tankButton = buttons.find((btn) => btn.textContent?.includes("시작하기") && !btn.textContent?.includes("시나리오"))
    expect(tankButton).not.toBeDisabled()
  })
})
