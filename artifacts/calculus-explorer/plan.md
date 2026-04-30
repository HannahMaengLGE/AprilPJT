# 미분 직관 탐구 실험실 구현 계획

## 아키텍처 결정

| 결정 | 선택 | 이유 |
|---|---|---|
| 화면 내비게이션 | 단일 페이지 React 상태 (`view` state) | 새로고침 시 자동 초기화(spec 요구사항), 잠금 우회 불가, 구현 단순 |
| 그래프 렌더링 | SVG 직접 구현 | jsdom에서 DOM 접근 가능 → Vitest로 테스트 가능, y=x²·√x에 충분 |
| 수학 계산 | 순수 TypeScript (`lib/`) | 외부 라이브러리 불필요, 단위 테스트 용이 |
| 상태 관리 | `useState` / `useReducer` in app/page.tsx | 단일 페이지이므로 Context 불필요 |
| 스타일링 | shadcn/ui + semantic tokens + `cn()` | 프로젝트 기존 스택 일관성 유지 |

## 인프라 리소스

None — 외부 런타임 자원 없음

## 데이터 모델

### Scenario
- `id: 'car' | 'tank'`
- `title: string`
- `fn: (x: number) => number` — y = x² 또는 y = √x
- `derivative: (x: number) => number` — 해석적 도함수
- `domain: [number, number]` — 드래그 가능 범위
- `steps: Step[]`

### Step
- `id: number`
- `question: string`
- `condition: StepCondition`

### StepCondition
- `type: 'free-explore' | 'reach-zero-slope' | 'reach-negative-slope' | 'reach-min-slope'`
- `threshold?: number` — `reach-zero-slope`에서 허용 오차 (기본 0.3)
- `minSlopeThreshold?: number` — `reach-min-slope`에서 도달 목표값 (예: 정의역 최솟값 기울기의 80%)

### View
- `'home' | 'explore' | 'scenario-complete' | 'all-complete'`

## 필요 스킬

| 스킬 | 적용 Task | 용도 |
|---|---|---|
| shadcn | Task 2, 4, 5, 6 | Card, Button, Badge 컴포넌트 사용; styling 규칙(semantic tokens, `cn()`, variant 우선) |
| next-best-practices | 전체 | RSC 경계 규칙 (`"use client"` 적용 기준), file-conventions |
| vercel-react-best-practices | Task 3, 5 | 드래그 이벤트 핸들러 ref 패턴, useLatest, 리렌더 최소화 |

## 영향 받는 파일

| 파일 경로 | 변경 유형 | 관련 Task |
|---|---|---|
| `app/page.tsx` | Modify | Task 2, 4, 6 |
| `types/calculus-explorer.ts` | New | Task 1 |
| `lib/calculus-explorer.ts` | New | Task 1 |
| `lib/calculus-explorer.test.ts` | New | Task 1 |
| `components/calculus-explorer/ScenarioCard.tsx` | New | Task 2 |
| `components/calculus-explorer/HomeScreen.tsx` | New | Task 2 |
| `components/calculus-explorer/HomeScreen.test.tsx` | New | Task 2 |
| `components/calculus-explorer/FunctionGraph.tsx` | New | Task 3 |
| `components/calculus-explorer/FunctionGraph.test.tsx` | New | Task 3 |
| `components/calculus-explorer/InfoPanel.tsx` | New | Task 4 |
| `components/calculus-explorer/ExploreScreen.tsx` | New | Task 4 |
| `components/calculus-explorer/ExploreScreen.test.tsx` | New | Task 4 |
| `hooks/useExploreProgress.ts` | New | Task 5 |
| `components/calculus-explorer/StepPanel.tsx` | New | Task 5 |
| `components/calculus-explorer/StepPanel.test.tsx` | New | Task 5 |
| `components/calculus-explorer/ScenarioComplete.tsx` | New | Task 6 |
| `components/calculus-explorer/FinalComplete.tsx` | New | Task 6 |
| `components/calculus-explorer/ScenarioComplete.test.tsx` | New | Task 6 |

---

## Tasks

### Task 1: 타입 정의 + 수학 계산 라이브러리

- **담당 시나리오**: spec Scenario 3 수용 기준의 수학 계산 부분 (기울기 수치, 경계 클램핑)
- **크기**: S (2 파일)
- **의존성**: None
- **참조**:
  - CLAUDE.md Architecture — `types/`는 의존성 없음, `lib/`는 `types`만 의존
- **구현 대상**:
  - `types/calculus-explorer.ts` — Scenario, Step, StepCondition, View 타입
  - `lib/calculus-explorer.ts` — 순수 계산 함수들
  - `lib/calculus-explorer.test.ts`
- **수용 기준**:
  - [ ] `derivative(x² at x=1.5)` → `3.0` (소수점 1자리 반올림)
  - [ ] `derivative(x² at x=0)` → `0.0`
  - [ ] `derivative(√x at x=4)` → `0.3` (1/2√4 ≈ 0.25 → 0.3 반올림)
  - [ ] `clampToDomain(x=5, domain=[-3,3])` → `3`
  - [ ] `clampToDomain(x=-5, domain=[-3,3])` → `-3`
  - [ ] `isConditionMet('reach-zero-slope', slope=0.2, threshold=0.3)` → `true`
  - [ ] `isConditionMet('reach-zero-slope', slope=0.5, threshold=0.3)` → `false`
  - [ ] `isConditionMet('reach-negative-slope', slope=-0.1)` → `true`
  - [ ] `isConditionMet('reach-negative-slope', slope=0.1)` → `false`
  - [ ] `isConditionMet('reach-min-slope', slope=-5.0, minSlopeThreshold=-4.8)` → `true` (slope ≤ threshold)
  - [ ] `isConditionMet('reach-min-slope', slope=-3.0, minSlopeThreshold=-4.8)` → `false`
  - [ ] `isConditionMet('free-explore', slope=any)` → `true`
- **검증**: `bun run test -- calculus-explorer`

---

### Task 2: 홈 화면 — 시나리오 카드 목록

- **담당 시나리오**: Scenario 1 (full)
- **크기**: M (3-4 파일)
- **의존성**: Task 1 (Scenario 타입)
- **참조**:
  - shadcn — Card, Button 컴포넌트; variant 우선, semantic token, `cn()`
  - next-best-practices — `app/page.tsx`는 `useState` 포함 → `"use client"` 경계 필요
- **구현 대상**:
  - `components/calculus-explorer/ScenarioCard.tsx` — 카드 1개 (활성/잠김 상태)
  - `components/calculus-explorer/HomeScreen.tsx` — 카드 2개 목록
  - `components/calculus-explorer/HomeScreen.test.tsx`
  - `app/page.tsx` — `view === 'home'` 분기 + CalcExplorer wrapper 추가
- **수용 기준**:
  - [ ] 홈화면에 시나리오 1 카드와 시나리오 2 카드가 모두 표시된다
  - [ ] 시나리오 1 카드에 "시작하기" 버튼이 보인다
  - [ ] 시나리오 2 카드에 잠금 아이콘(`lock`)이 표시된다
  - [ ] 시나리오 2 카드의 버튼은 `disabled` 속성이 있어 클릭에 반응하지 않는다
  - [ ] 컴포넌트 마운트 초기 상태에서 시나리오 2는 항상 잠김 상태로 렌더된다 (외부 저장소 미사용)
- **검증**: `bun run test -- HomeScreen`

---

### Checkpoint: Tasks 1-2 이후
- [ ] `bun run test` — 전체 테스트 통과
- [ ] `bun run build` — 빌드 성공
- [ ] 브라우저에서 홈화면이 렌더되고 시나리오 2가 잠김 상태로 표시됨

---

### Task 3: SVG 그래프 컴포넌트 — 드래그 + 접선 실시간 업데이트

- **담당 시나리오**: Scenario 3 (full), Scenario 2 partial (그래프 렌더 부분)
- **크기**: M (2 파일)
- **의존성**: Task 1 (`lib/calculus-explorer.ts`)
- **참조**:
  - vercel-react-best-practices — event handler refs(`useLatest`) 패턴, mousemove 핸들러 cleanup
  - spec Scenario 3 성공 기준 — 100ms 이내 업데이트, 소수점 1자리, 경계 클램핑
- **구현 대상**:
  - `components/calculus-explorer/FunctionGraph.tsx` (`"use client"`) — SVG 곡선 + 드래그 포인트 + 접선
  - `components/calculus-explorer/FunctionGraph.test.tsx`
- **수용 기준**:
  - [ ] `fn={x => x*x}` prop으로 렌더 시 SVG 안에 `<polyline>` 또는 `<path>` 요소가 존재한다
  - [ ] 드래그 가능한 `<circle>` 요소가 렌더된다
  - [ ] 포인트를 mousedown → mousemove 시뮬레이션하면 접선 `<line>` 요소의 속성이 변경된다
  - [ ] `onSlopeChange` 콜백이 소수점 1자리 기울기 값으로 호출된다 (예: `3.0`, `-1.5`, `0.0`)
  - [ ] 음수 기울기일 때 `onSlopeChange`가 음수 값으로 호출된다 (예: `-2.1`)
  - [ ] 포인트를 domain 밖으로 드래그해도 `onXChange` 콜백이 domain 경계값을 넘지 않는다
- **검증**: `bun run test -- FunctionGraph`

---

### Task 4: 탐구 화면 — 레이아웃 + 정보 패널 통합

- **담당 시나리오**: Scenario 2 (full), Scenario 3 (UI 통합 부분)
- **크기**: M (4 파일)
- **의존성**: Task 2 (HomeScreen 전환 진입점), Task 3 (FunctionGraph)
- **참조**:
  - shadcn — Card, Button; semantic tokens
  - next-best-practices — `"use client"` 경계 (드래그 이벤트 포함)
  - wireframe.html — 탐구(초기)·탐구(조작 중) 화면의 레이아웃 구조
- **구현 대상**:
  - `components/calculus-explorer/InfoPanel.tsx` — 기울기 수치 + x값 표시 (초기 안내 문구 포함)
  - `components/calculus-explorer/ExploreScreen.tsx` (`"use client"`) — FunctionGraph + InfoPanel 조합 레이아웃
  - `components/calculus-explorer/ExploreScreen.test.tsx`
  - `app/page.tsx` — `view === 'explore'` 분기 추가, 시나리오별 fn/domain 주입
- **수용 기준**:
  - [ ] 홈화면 "시작하기" 클릭 시 탐구 화면이 표시된다
  - [ ] 탐구 화면에 함수 그래프, 드래그 가능한 점, 1단계 질문 프롬프트가 표시된다
  - [ ] 점을 움직이지 않은 초기 상태에서 "점을 움직여 보세요" 안내 문구가 표시된다
  - [ ] 점을 드래그하면 InfoPanel에 기울기 수치와 x값이 표시된다 ("점을 움직여 보세요"가 사라진다)
  - [ ] 시나리오 2(`id='tank'`) prop으로 탐구 화면 렌더 시 그래프와 1단계 질문 프롬프트가 표시된다
- **검증**: `bun run test -- ExploreScreen`

---

### Checkpoint: Tasks 3-4 이후
- [ ] `bun run test` — 전체 테스트 통과
- [ ] `bun run build` — 빌드 성공
- [ ] 브라우저: 홈 → 시나리오 1 탐구 화면으로 이동, 그래프 점 드래그 시 기울기·x값이 실시간 업데이트됨

---

### Task 5: 단계 진행 시스템 — 조건 달성 → 발견! + 다음 단계 언락

- **담당 시나리오**: Scenario 4 (full)
- **크기**: M (3 파일)
- **의존성**: Task 1 (`isConditionMet`), Task 4 (ExploreScreen에 통합)
- **참조**:
  - vercel-react-best-practices — useReducer for complex state transitions
  - spec Scenario 4 — 단계별 달성 조건 표 (5단계 × 조건 유형)
- **구현 대상**:
  - `hooks/useExploreProgress.ts` — 단계 상태, 조건 검사, 발견 메시지, 다음 단계 언락
  - `components/calculus-explorer/StepPanel.tsx` — 단계 목록 + 질문 + 발견! 메시지 + 다음 단계 버튼
  - `components/calculus-explorer/StepPanel.test.tsx`
- **수용 기준**:
  - [ ] 초기 상태에서 "다음 단계" 버튼이 `disabled`이다
  - [ ] |기울기| < 0.3인 값을 step 2에 전달하면 "발견!" 메시지가 표시된다
  - [ ] 기울기 < 0인 값을 step 3에 전달하면 "발견!" 메시지가 표시된다
  - [ ] `reach-min-slope` 조건의 `minSlopeThreshold` 이하 값을 step 4에 전달하면 "발견!" 메시지가 표시된다
  - [ ] "발견!" 메시지가 표시될 때 "다음 단계" 버튼이 `disabled`가 해제된다
  - [ ] "다음 단계" 클릭 후 다음 단계의 질문이 표시된다
  - [ ] 완료된 단계는 체크 아이콘과 함께 단계 목록에 표시된다
  - [ ] 현재 진행 중인 단계는 굵은 텍스트로 표시된다
- **검증**: `bun run test -- StepPanel`

---

### Task 6: 시나리오 완료 + 잠금 해제 + 전체 완료 화면

- **담당 시나리오**: Scenario 5 (full), Scenario 6 (full), Scenario 7 (full)
- **크기**: M (4 파일)
- **의존성**: Task 5 (5단계 완료 이벤트), Task 2 (HomeScreen 잠금 해제 상태)
- **참조**:
  - spec 불변 규칙 — '미분', '도함수', '미분계수'는 FinalComplete 컴포넌트에서만 등장
  - wireframe.html — 시나리오 완료, 전체 완료 화면 레이아웃
- **구현 대상**:
  - `components/calculus-explorer/ScenarioComplete.tsx` — 발견 요약 + "홈으로 돌아가기"
  - `components/calculus-explorer/FinalComplete.tsx` — 두 시나리오 요약 + '미분' 개념 첫 등장
  - `components/calculus-explorer/ScenarioComplete.test.tsx`
  - `app/page.tsx` — `view === 'scenario-complete'` / `'all-complete'` 분기, `unlockedScenarios` 상태 관리
- **수용 기준**:
  - [ ] 5단계 완료 후 "다음 단계" 클릭 시 시나리오 완료 화면이 표시된다
  - [ ] 시나리오 완료 화면에 "홈으로 돌아가기" 버튼이 표시된다
  - [ ] 시나리오 완료 화면에 '미분', '도함수', '미분계수' 텍스트가 없다
  - [ ] 시나리오 1 완료 후 홈으로 돌아오면 시나리오 2 카드에 "시작하기" 버튼이 표시된다
  - [ ] 시나리오 2 완료 후 전체 완료 화면이 표시된다
  - [ ] 전체 완료 화면에 '미분'이라는 단어가 포함된 텍스트가 표시된다
  - [ ] 전체 완료 화면에 "홈으로 돌아가기" 버튼이 표시되고 클릭 시 홈화면으로 이동한다
- **검증**: `bun run test -- ScenarioComplete` 및 `bun run test -- FinalComplete`

---

### Checkpoint: Task 6 이후 (최종)
- [ ] `bun run test` — 전체 테스트 통과
- [ ] `bun run build` — 빌드 성공
- [ ] E2E: `bun run test:e2e` — smoke.spec.ts 기존 테스트 통과
- [ ] Human review: 브라우저에서 전체 흐름(홈 → 시나리오 1 완료 → 홈 복귀 → 시나리오 2 완료 → 전체 완료) 확인
  - 불변 규칙 점검: 탐구 화면 어디에서도 '미분' 단어가 보이지 않음
  - 불변 규칙 점검: 드래그 시 점이 domain 경계를 넘지 않음

---

## 미결정 항목
- 시나리오 2 (물탱크, y=√x) 5단계별 달성 조건 세부 내용 — **Task 1 완료 전에 결정** (StepCondition 타입 확정 전)
- 각 단계 질문 프롬프트 최종 텍스트 — Task 5 구현 중 확정
