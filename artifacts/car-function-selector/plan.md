# 달리는 차 함수 선택 기능 구현 계획

## 아키텍처 결정

| 결정 | 선택 | 이유 |
|---|---|---|
| 함수 변형 정의 | `lib/calculus-explorer.ts`에 `CAR_VARIANTS` 상수 | 시나리오 정의와 같은 위치 / 데이터 모델 일관성 |
| 함수 선택 state | `ExploreScreen` 내부 `useState` | car 시나리오에만 적용되는 로컬 state / 글로벌 state 불필요 |
| 함수 변경 시 동작 | 진행도 + 그래프 점 + slope 모두 초기화 | spec Scenario 3 요구사항 |
| UI 컴포넌트 | 신규 `FunctionSelector` 컴포넌트 | 라디오 버튼 그룹 캡슐화 / 재사용 가능성 |

## 데이터 모델

### CarVariant
- `id: 'standard' | 'accel-decel' | 'decel'`
- `label: string` — 라디오 버튼 라벨 (예: "가속 (y = x²)")
- `fn: (x: number) => number`
- `derivative: (x: number) => number`
- `domain: [number, number]`
- `initialX: number`
- `step4Threshold: number` — 함수별 Step 4 조건 임계값

## 영향 받는 파일

| 파일 | 변경 유형 | Task |
|---|---|---|
| `types/calculus-explorer.ts` | Modify | Task 1 |
| `lib/calculus-explorer.ts` | Modify | Task 1 |
| `components/calculus-explorer/FunctionSelector.tsx` | New | Task 2 |
| `hooks/useExploreProgress.ts` | Modify | Task 3 |
| `components/calculus-explorer/ExploreScreen.tsx` | Modify | Task 3 |

---

## Tasks

### Task 1: CarVariant 타입 + 변형 데이터 정의

**구현 대상**:
- `types/calculus-explorer.ts` — `CarVariantId`, `CarVariant` 타입 추가
- `lib/calculus-explorer.ts` — `CAR_VARIANTS` 상수 추가

**3가지 변형**:
- **standard** (가속): `fn=x²`, `derivative=2x`, `domain=[-3,3]`, `initialX=1.5`, `step4Threshold=-4.8`
- **accel-decel** (가속 후 감속): `fn=x²-2x`, `derivative=2x-2`, `domain=[-3,3]`, `initialX=2`, `step4Threshold=-4.8`
- **decel** (감속): `fn=-x²+4x`, `derivative=-2x+4`, `domain=[-3,3]`, `initialX=0.5`, `step4Threshold=-1.8`

**수용 기준**:
- [ ] `CAR_VARIANTS.standard.derivative(1.5)` → 3
- [ ] `CAR_VARIANTS["accel-decel"].derivative(1)` → 0
- [ ] `CAR_VARIANTS.decel.derivative(2)` → 0
- [ ] 각 변형의 `step4Threshold`는 해당 함수의 domain 안에서 도달 가능

---

### Task 2: FunctionSelector 컴포넌트

**구현 대상**:
- `components/calculus-explorer/FunctionSelector.tsx` — 라디오 버튼 그룹

**Props**:
- `variants: CarVariant[]`
- `selectedId: CarVariantId`
- `onChange: (id: CarVariantId) => void`

**수용 기준**:
- [ ] 변형 개수만큼 라디오 버튼 렌더
- [ ] 선택된 라디오 버튼만 checked
- [ ] 클릭 시 onChange 호출
- [ ] 라벨은 `variant.label` 사용
- [ ] 시각적으로 선택 상태가 명확함 (활성 표시)

---

### Task 3: ExploreScreen 통합 + 진행도 초기화

**구현 대상**:
- `hooks/useExploreProgress.ts` — `reset()` 함수 export
- `components/calculus-explorer/ExploreScreen.tsx` — car 시나리오일 때 FunctionSelector 표시 + 함수 변경 시 초기화

**동작**:
- `scenarioId === "car"`일 때만 FunctionSelector 표시
- 함수 변경 시:
  - 그래프의 x를 새 variant의 initialX로 초기화
  - slope를 null로 초기화
  - hasStarted를 false로 초기화
  - progress.reset() 호출
- car 시나리오의 `fn`, `derivative`, `domain`은 선택된 variant에서 가져옴
- car 시나리오의 step 4 condition threshold도 variant에서 가져옴

**수용 기준**:
- [ ] car 시나리오 진입 시 FunctionSelector가 표시된다
- [ ] tank 시나리오 진입 시 FunctionSelector가 표시되지 않는다
- [ ] 다른 함수 라디오 버튼 클릭 시 그래프가 즉시 변경된다
- [ ] 함수 변경 시 진행도가 Step 1로 초기화된다
- [ ] 함수 변경 시 점이 새 함수의 initialX로 이동한다
- [ ] 각 변형에서 5단계 모두 달성 가능하다 (각자의 step4Threshold)

---

### Final Checkpoint
- [ ] `bun run test` 통과
- [ ] `bun run build` 통과
- [ ] 브라우저: 함수 선택 → 그래프 변경 → 단계 초기화 흐름 확인
