# Calculus Explorer — Learnings

---
category: spec-ambiguity
applied: not-yet
---
## StepCondition 타입을 4개에서 4개로 재설계 (negative-slope·min-slope 통합)

**상황**: Step 3 (Task 1 시작 전), plan.md의 미결정 항목 "시나리오 2 5단계 조건"을 해소하면서 `reach-negative-slope`와 `reach-min-slope`가 의미상 같은 술어("slope ≤ X")라는 것을 발견. 시나리오 2는 양수 기울기 영역만 다루므로 `reach-slope-above`도 필요했다.
**판단**: `reach-negative-slope`(threshold=−0.1로 표현)와 `reach-min-slope`(threshold=−4.8로 표현)를 `reach-slope-below`로 통합. `reach-slope-above`를 신설. 4개 타입을 유지하면서 시나리오 2까지 표현 가능. plan.md의 Task 1·5 수용 기준을 새 타입으로 업데이트해야 함.
**다시 마주칠 가능성**: 중간 — spec→plan 전환 시 조건 술어를 세분화한 타입이 통합 가능한 경우가 종종 있다. 도메인이 추가되면 의미 기반 통합으로 다시 점검할 가치가 있음.

---
category: task-ordering
applied: not-yet
---
## 시나리오 2 단계 조건을 Task 1 시작 전에 잠금

**상황**: Step 1 사전 점검 중, plan.md 미결정 항목으로 "시나리오 2 단계 조건"이 남아 있었다. 원래 Task 1 완료 전에 결정하기로 plan에 명시되어 있었음.
**판단**: StepCondition 타입과 시나리오 2의 5단계 조건을 동시에 확정하고 `learnings.md`에 기록. 이렇게 하지 않으면 Task 1 구현 후 새 타입을 추가하면서 테스트와 lib을 두 번 만져야 했을 것.
**다시 마주칠 가능성**: 높음 — 미결정 항목이 데이터 모델(타입)과 결합돼 있으면 first-task 전에 반드시 잠가야 함. 일반화 가능: "타입 의존 미결정은 first-task 전에 결정한다".

---
category: type-safety-enforcement
applied: not-yet
---
## 컴포넌트 Props에 ScenarioId 타입 강제

**상황**: HomeScreen과 page.tsx에서 string으로 scenarioId를 다루다가 Set<string> vs Set<ScenarioId> 타입 불일치가 발생. '차' vs '탱크' 두 시나리오만 존재하는 domain에서 임의의 문자열이 slip through할 수 있었음.
**판단**: ScenarioId 타입을 명시적으로 import하고 모든 props와 state에 적용. 컴파일 타임에 불가능한 scenarioId (예: 'rocket')가 런타임에 reach하지 않도록 보장.
**다시 마우칠 가능성**: 높음 — 고정된 enum-like 타입이 여러 컴포넌트 계층을 통해 흐를 때마다 검토할 가치가 있음. 패턴: "discriminated union 타입은 props 계층 전체에서 적용돼야 한다".

---
category: exhaustiveness-checking
applied: not-yet
---
## Switch 문에 명시적 exhaustiveness check 추가

**상황**: `isConditionMet`의 switch 문에 default 케이스가 없어서, StepCondition 타입에 새 case가 추가되면 조용히 실패할 수 있었음. TypeScript는 exhaustiveness를 감지하지만 런타임에는 undefined를 반환하는 함수가 문제를 감춤.
**판단**: `default: const exhaustive: never = condition; return exhaustive;` 패턴을 적용. 새 condition 타입이 추가되면 TypeScript가 즉시 compile error를 내고, 누군가 강제로 넘어가면 런타임 error로 catch됨.
**다시 마주칠 가능성**: 높음 — discriminated union을 switch로 처리하는 모든 곳. 패턴: "타입 sealed인 switch 문에는 exhaustiveness default를 달아야 한다".

---
category: spec-invariant-enforcement
applied: not-yet
---
## HomeScreen 제목에서 '미분' 제거

**상황**: HomeScreen 제목이 "미분 직관 탐구 실험실"이었는데, spec 불변 규칙이 "미분·도함수·미분계수는 FinalComplete 화면에서만 등장"이라고 명시. code-reviewer 지적으로 인해 발견.
**판단**: 제목을 "변화율 탐구 실험실"로 변경. '변화율'은 spec에 명시된 허용 개념(미분의 직관).
**다시 마주칠 가능성**: 중간 — 교육 콘텐츠에서 도메인 용어(미분, 도함수)는 학습 경로의 특정 지점에서만 도입돼야 함. 패턴: "spec invariant에 명명된 용어(특히 금지·허용 목록)는 모든 컴포넌트에 걸쳐 점검돼야 한다".

---
category: condition-threshold-verification
applied: not-yet
---
## Step 3 조건 임계값: -0.5 → 0

**상황**: Step 3 ("기울기가 음수가 되는 구간은?") 조건이 threshold=-0.5로 설정돼 있었음. 이는 "기울기가 음수"라는 의도와 맞지 않음. -0.5와 0 사이 음수(예: -0.1)에서는 조건이 만족 안 됨.
**판단**: threshold를 0으로 변경. `reach-slope-below` 조건의 의미 "slope ≤ threshold"를 정확히 문자 그대로 적용하면 음수 모두를 capture할 수 있음.
**다시 마주칠 가능성**: 높음 — spec에서 "음수 구간 찾기"라는 의도를 코드의 임계값으로 변환할 때 항상 점검 필요. 패턴: "학습 목표(의도)와 condition threshold(구현)의 대응을 명시해야 한다".

---
category: navigation-flow
applied: not-yet
---
## Tank 시나리오 완료 흐름: scenario-complete 회피

**상황**: 원래 tank 완료 후 scenario-complete 화면을 거쳐서 all-complete로 가려고 했음. 그런데 spec Scenario 7("전체 완료 화면")에서 tank 완료 시 "전체 완료 화면이 표시된다"고 명시. scenario-complete를 거치는 것은 불필요한 detour.
**판단**: ExploreScreen의 handleNextStep에서 tank 시나리오에 대해 onAllComplete를 바로 호출하도록 변경.
**다시 마주칠 가능성**: 중간 — 경로별(시나리오별) 다른 네비게이션이 필요할 때 마다. 패턴: "시나리오가 다르면 완료 흐름도 달라질 수 있음. spec Scenario 번호로 흐름 표를 만들어 비교해야 한다".

---

## 최종 결과 요약

**실행 완료**: 6개 Task 모두 구현
- Task 1: 타입 + 라이브러리 (28 tests ✓)
- Task 2: HomeScreen (11 tests ✓)
- Task 3: FunctionGraph (SVG drag + tangent, 12 tests ✓)
- Task 4: ExploreScreen (11 tests ✓)
- Task 5: useExploreProgress + StepPanel (8 tests + 4 tests ✓)
- Task 6: ScenarioComplete + FinalComplete (4 tests ✓)

**최종 상태**:
- ✅ 78개 unit test 통과 (8 파일)
- ✅ `bun run build` 성공
- ✅ TypeScript 컴파일 성공 (type safety 강화)
- ✅ 모든 수용 기준 만족 (spec vs code 대응 검증 완료)
- ✅ Spec 불변 규칙 준수 ('미분' 용어는 FinalComplete에서만 등장)

**Compound 즉시 승격 대상**:
1. **Discriminated union exhaustiveness pattern** → `.claude/rules/exhaustiveness-checking.md`에 저장할 가치 (switch default case 규칙)
2. **Enum-like 타입의 prop 전파** → 타입 강제 규칙 문서화
3. **Spec invariant 검증 checklist** → CLAUDE.md Testing 섹션에 추가
