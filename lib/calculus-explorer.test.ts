import { describe, expect, it } from "vitest"

import {
  CAR_VARIANTS,
  SCENARIOS,
  clampToDomain,
  isConditionMet,
  roundToTenths,
  slopeAt,
} from "./calculus-explorer"

describe("roundToTenths", () => {
  it("rounds 3.0 to 3.0", () => {
    expect(roundToTenths(3)).toBe(3)
  })

  it("rounds 0.25 to 0.3", () => {
    expect(roundToTenths(0.25)).toBe(0.3)
  })

  it("preserves negative sign", () => {
    expect(roundToTenths(-1.55)).toBe(-1.5)
  })
})

describe("clampToDomain", () => {
  it("returns x within domain unchanged", () => {
    expect(clampToDomain(1.5, [-3, 3])).toBe(1.5)
  })

  it("clamps x above max to max", () => {
    expect(clampToDomain(5, [-3, 3])).toBe(3)
  })

  it("clamps x below min to min", () => {
    expect(clampToDomain(-5, [-3, 3])).toBe(-3)
  })

  it("clamps x=0 to domain min when min is positive", () => {
    expect(clampToDomain(0, [0.25, 9])).toBe(0.25)
  })
})

describe("slopeAt — 시나리오 1 (y = x²)", () => {
  it("derivative at x=1.5 returns 3.0", () => {
    expect(slopeAt(SCENARIOS.car, 1.5)).toBe(3)
  })

  it("derivative at x=0 returns 0.0", () => {
    expect(slopeAt(SCENARIOS.car, 0)).toBe(0)
  })

  it("derivative at x=-3 returns -6.0", () => {
    expect(slopeAt(SCENARIOS.car, -3)).toBe(-6)
  })

  it("clamps x out of domain before computing", () => {
    expect(slopeAt(SCENARIOS.car, 100)).toBe(slopeAt(SCENARIOS.car, 3))
  })
})

describe("slopeAt — 시나리오 2 (y = √x)", () => {
  it("derivative at x=4 returns 0.3 (1/(2√4)=0.25 → 0.3 반올림)", () => {
    expect(slopeAt(SCENARIOS.tank, 4)).toBe(0.3)
  })

  it("derivative at x=1 returns 0.5", () => {
    expect(slopeAt(SCENARIOS.tank, 1)).toBe(0.5)
  })

  it("derivative at x=9 returns 0.2 (1/(2*3)≈0.167 → 0.2 반올림)", () => {
    expect(slopeAt(SCENARIOS.tank, 9)).toBe(0.2)
  })
})

describe("isConditionMet", () => {
  describe("free-explore", () => {
    it("always returns true regardless of slope", () => {
      expect(isConditionMet({ type: "free-explore" }, 0)).toBe(true)
      expect(isConditionMet({ type: "free-explore" }, 100)).toBe(true)
      expect(isConditionMet({ type: "free-explore" }, -100)).toBe(true)
    })
  })

  describe("reach-zero-slope", () => {
    it("returns true when |slope| < threshold", () => {
      expect(isConditionMet({ type: "reach-zero-slope", threshold: 0.3 }, 0.2)).toBe(true)
      expect(isConditionMet({ type: "reach-zero-slope", threshold: 0.3 }, -0.2)).toBe(true)
    })

    it("returns false when |slope| >= threshold", () => {
      expect(isConditionMet({ type: "reach-zero-slope", threshold: 0.3 }, 0.5)).toBe(false)
      expect(isConditionMet({ type: "reach-zero-slope", threshold: 0.3 }, -0.5)).toBe(false)
    })
  })

  describe("reach-slope-below", () => {
    it("returns true when slope <= threshold (negative target)", () => {
      expect(isConditionMet({ type: "reach-slope-below", threshold: -0.5 }, -0.6)).toBe(true)
      expect(isConditionMet({ type: "reach-slope-below", threshold: -0.5 }, -0.5)).toBe(true)
    })

    it("returns false when slope > threshold", () => {
      expect(isConditionMet({ type: "reach-slope-below", threshold: -0.5 }, -0.4)).toBe(false)
      expect(isConditionMet({ type: "reach-slope-below", threshold: -0.5 }, 0.1)).toBe(false)
    })

    it("handles steep negative threshold (Step 4)", () => {
      expect(isConditionMet({ type: "reach-slope-below", threshold: -4.8 }, -5.0)).toBe(true)
      expect(isConditionMet({ type: "reach-slope-below", threshold: -4.8 }, -3.0)).toBe(false)
    })
  })

  describe("reach-slope-above", () => {
    it("returns true when slope >= threshold", () => {
      expect(isConditionMet({ type: "reach-slope-above", threshold: 0.6 }, 0.7)).toBe(true)
      expect(isConditionMet({ type: "reach-slope-above", threshold: 0.6 }, 0.6)).toBe(true)
    })

    it("returns false when slope < threshold", () => {
      expect(isConditionMet({ type: "reach-slope-above", threshold: 0.6 }, 0.5)).toBe(false)
    })
  })
})

describe("SCENARIOS structure", () => {
  it("car scenario has 5 steps", () => {
    expect(SCENARIOS.car.steps).toHaveLength(5)
  })

  it("tank scenario has 5 steps", () => {
    expect(SCENARIOS.tank.steps).toHaveLength(5)
  })

  it("car scenario has 5 summaries", () => {
    expect(SCENARIOS.car.summaries).toHaveLength(5)
  })

  it("tank scenario has 5 summaries", () => {
    expect(SCENARIOS.tank.summaries).toHaveLength(5)
  })

  it("car scenario step 2 condition is reach-zero-slope with threshold 0.3", () => {
    expect(SCENARIOS.car.steps[1].condition).toEqual({
      type: "reach-zero-slope",
      threshold: 0.3,
    })
  })

  it("tank scenario step 2 condition is reach-slope-above", () => {
    expect(SCENARIOS.tank.steps[1].condition.type).toBe("reach-slope-above")
  })
})

describe("CAR_VARIANTS", () => {
  it("standard variant: derivative(1.5) === 3", () => {
    expect(CAR_VARIANTS.standard.derivative(1.5)).toBe(3)
  })

  it("accel-decel variant: derivative(1) === 0 (vertex)", () => {
    expect(CAR_VARIANTS["accel-decel"].derivative(1)).toBe(0)
  })

  it("decel variant: derivative(2) === 0 (vertex)", () => {
    expect(CAR_VARIANTS.decel.derivative(2)).toBe(0)
  })

  it("standard step4Threshold reachable in domain (-3 to 3)", () => {
    const variant = CAR_VARIANTS.standard
    const minDerivativeAtDomain = variant.derivative(variant.domain[0])
    expect(minDerivativeAtDomain).toBeLessThanOrEqual(variant.step4Threshold)
  })

  it("accel-decel step4Threshold reachable in domain (-3 to 3)", () => {
    const variant = CAR_VARIANTS["accel-decel"]
    const minDerivativeAtDomain = variant.derivative(variant.domain[0])
    expect(minDerivativeAtDomain).toBeLessThanOrEqual(variant.step4Threshold)
  })

  it("decel step4Threshold reachable in domain (-3 to 3)", () => {
    const variant = CAR_VARIANTS.decel
    const maxX = variant.domain[1]
    const slopeAtMaxX = variant.derivative(maxX)
    expect(slopeAtMaxX).toBeLessThanOrEqual(variant.step4Threshold)
  })

  it("each variant has a non-empty label", () => {
    expect(CAR_VARIANTS.standard.label.length).toBeGreaterThan(0)
    expect(CAR_VARIANTS["accel-decel"].label.length).toBeGreaterThan(0)
    expect(CAR_VARIANTS.decel.label.length).toBeGreaterThan(0)
  })
})
