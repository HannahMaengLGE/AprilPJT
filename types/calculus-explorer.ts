export type ScenarioId = "car" | "tank"

export type CarVariantId = "standard" | "accel-decel" | "decel"

export interface CarVariant {
  id: CarVariantId
  label: string
  fn: (x: number) => number
  derivative: (x: number) => number
  domain: [number, number]
  initialX: number
  step4Threshold: number
}

export type TankVariantId = "sqrt" | "cbrt" | "fourth-root"

export interface TankVariant {
  id: TankVariantId
  label: string
  fn: (x: number) => number
  derivative: (x: number) => number
  domain: [number, number]
  initialX: number
  step2Threshold: number
  step3Threshold: number
  step4Threshold: number
}

export type StepCondition =
  | { type: "free-explore" }
  | { type: "reach-zero-slope"; threshold: number }
  | { type: "reach-slope-below"; threshold: number }
  | { type: "reach-slope-above"; threshold: number }

export interface Step {
  id: number
  question: string
  condition: StepCondition
  discoveryMessage: string
}

export interface Scenario {
  id: ScenarioId
  title: string
  description: string
  fn: (x: number) => number
  derivative: (x: number) => number
  domain: [number, number]
  initialX: number
  steps: Step[]
  summaries: string[]
}

export type View =
  | { type: "home" }
  | { type: "explore"; scenarioId: ScenarioId }
  | { type: "scenario-complete"; scenarioId: ScenarioId }
  | { type: "all-complete" }
