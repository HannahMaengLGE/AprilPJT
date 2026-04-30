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
