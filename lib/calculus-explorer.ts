import type { CarVariant, CarVariantId, Scenario, ScenarioId, StepCondition, TankVariant, TankVariantId } from "@/types/calculus-explorer"

export const CAR_VARIANTS: Record<CarVariantId, CarVariant> = {
  standard: {
    id: "standard",
    label: "U자 계곡 (y = x²)",
    fn: (x) => x * x,
    derivative: (x) => 2 * x,
    domain: [-3, 3],
    initialX: 1.5,
    step4Threshold: -4.8,
  },
  "accel-decel": {
    id: "accel-decel",
    label: "비대칭 계곡 (y = x² - 2x)",
    fn: (x) => x * x - 2 * x,
    derivative: (x) => 2 * x - 2,
    domain: [-3, 3],
    initialX: 2,
    step4Threshold: -4.8,
  },
  decel: {
    id: "decel",
    label: "산 모양 (y = -x² + 4x)",
    fn: (x) => -x * x + 4 * x,
    derivative: (x) => -2 * x + 4,
    domain: [-3, 3],
    initialX: 0.5,
    step4Threshold: -1.8,
  },
}

export const TANK_VARIANTS: Record<TankVariantId, TankVariant> = {
  sqrt: {
    id: "sqrt",
    label: "제곱근 (y = √x)",
    fn: (x) => Math.sqrt(x),
    derivative: (x) => 1 / (2 * Math.sqrt(x)),
    domain: [0.25, 9],
    initialX: 4,
    step2Threshold: 0.6,
    step3Threshold: 0.3,
    step4Threshold: 0.2,
  },
  cbrt: {
    id: "cbrt",
    label: "세제곱근 (y = ∛x)",
    fn: (x) => Math.cbrt(x),
    derivative: (x) => 1 / (3 * Math.pow(x, 2 / 3)),
    domain: [0.25, 9],
    initialX: 2,
    step2Threshold: 0.6,
    step3Threshold: 0.3,
    step4Threshold: 0.2,
  },
  "fourth-root": {
    id: "fourth-root",
    label: "네제곱근 (y = ∜x)",
    fn: (x) => Math.pow(x, 1 / 4),
    derivative: (x) => 1 / (4 * Math.pow(x, 3 / 4)),
    domain: [0.25, 9],
    initialX: 1,
    step2Threshold: 0.6,
    step3Threshold: 0.3,
    step4Threshold: 0.2,
  },
}

export function roundToTenths(value: number): number {
  return Math.round(value * 10) / 10
}

export function clampToDomain(x: number, domain: [number, number]): number {
  const [min, max] = domain
  if (x < min) return min
  if (x > max) return max
  return x
}

export function slopeAt(scenario: Scenario, x: number): number {
  const clampedX = clampToDomain(x, scenario.domain)
  return roundToTenths(scenario.derivative(clampedX))
}

export function isConditionMet(condition: StepCondition, slope: number): boolean {
  switch (condition.type) {
    case "free-explore":
      return true
    case "reach-zero-slope":
      return Math.abs(slope) < condition.threshold
    case "reach-slope-below":
      return slope <= condition.threshold
    case "reach-slope-above":
      return slope >= condition.threshold
    default: {
      const exhaustive: never = condition
      return exhaustive
    }
  }
}

export const SCENARIOS: Record<ScenarioId, Scenario> = {
  car: {
    id: "car",
    title: "롤러코스터 트랙",
    description: "롤러코스터 트랙의 경사도가 위치마다 어떻게 변하는지 탐구해보세요",
    fn: (x) => x * x,
    derivative: (x) => 2 * x,
    domain: [-3, 3],
    initialX: 1.5,
    steps: [
      {
        id: 1,
        question: "점을 움직이면 무엇이 변하나요?",
        condition: { type: "free-explore" },
        discoveryMessage: "잘 했어요! 점을 움직일 때 접선의 기울기가 함께 변하는 것을 확인했어요.",
      },
      {
        id: 2,
        question: "기울기가 0인 지점(평평한 구간)을 찾아보세요",
        condition: { type: "reach-zero-slope", threshold: 0.3 },
        discoveryMessage: "발견! 트랙이 평평해지는 지점이에요. 정상이나 가장 낮은 곳에서는 순간적으로 경사가 0이 됩니다.",
      },
      {
        id: 3,
        question: "트랙이 내려가는 구간(기울기가 음수)은 어디인가요?",
        condition: { type: "reach-slope-below", threshold: 0 },
        discoveryMessage: "발견! 기울기가 음수인 구간은 트랙이 내려가는 곳이에요.",
      },
      {
        id: 4,
        question: "가장 가파르게 내려가는 지점은 어디인가요?",
        condition: { type: "reach-slope-below", threshold: -4.8 },
        discoveryMessage: "발견! 가장 가파른 하강 구간이에요. 기울기 값이 가장 작은(가장 큰 음수) 위치예요.",
      },
      {
        id: 5,
        question: "전체 트랙에서 경사도는 어떻게 변했나요?",
        condition: { type: "free-explore" },
        discoveryMessage: "정리되었어요. 경사도(기울기)가 음수→0→양수로 변했고, 위치마다 트랙의 기울기가 달랐어요.",
      },
    ],
    summaries: [
      "점을 이동할 때 접선의 기울기가 변한다",
      "기울기가 0인 지점이 존재한다 (정상 또는 저점)",
      "기울기는 양수 구간(오르막)과 음수 구간(내리막)으로 나뉜다",
      "가장 가파르게 내려가는 지점이 있다",
      "기울기는 전체 트랙에서 일정한 패턴을 가진다",
    ],
  },
  tank: {
    id: "tank",
    title: "물탱크 채우기",
    description: "물탱크가 채워질 때 수위 변화의 속도를 탐구해보세요",
    fn: (x) => Math.sqrt(x),
    derivative: (x) => 1 / (2 * Math.sqrt(x)),
    domain: [0.25, 9],
    initialX: 4,
    steps: [
      {
        id: 1,
        question: "점을 움직이면 무엇이 변하나요?",
        condition: { type: "free-explore" },
        discoveryMessage: "잘 했어요! 위치마다 수위가 차오르는 속도(기울기)가 다르네요.",
      },
      {
        id: 2,
        question: "빠르게 차오르는 곳을 찾아보세요 (기울기가 큰 곳)",
        condition: { type: "reach-slope-above", threshold: 0.6 },
        discoveryMessage: "발견! 시작 부분에서 수위가 빠르게 차올라요.",
      },
      {
        id: 3,
        question: "천천히 차오르는 곳을 찾아보세요 (기울기가 작은 곳)",
        condition: { type: "reach-slope-below", threshold: 0.3 },
        discoveryMessage: "발견! 시간이 갈수록 차오르는 속도가 느려지네요.",
      },
      {
        id: 4,
        question: "더 천천히 차오르는 곳은 어디인가요?",
        condition: { type: "reach-slope-below", threshold: 0.2 },
        discoveryMessage: "발견! 끝부분에서는 거의 평평해지죠. 기울기가 0에 가까워져요.",
      },
      {
        id: 5,
        question: "시간이 지나면서 어떻게 변했나요?",
        condition: { type: "free-explore" },
        discoveryMessage: "정리되었어요. 기울기는 항상 양수지만, 점점 작아져 0에 가까워졌어요.",
      },
    ],
    summaries: [
      "점을 이동할 때 접선의 기울기가 변한다",
      "시작 부분에서 기울기가 크다 (빠르게 차오름)",
      "끝 부분에서 기울기가 작다 (천천히 차오름)",
      "기울기가 점점 작아지면서 0에 가까워진다",
      "기울기는 전체적으로 항상 양수이다",
    ],
  },
}
