"use client"

import { ScenarioCard } from "./ScenarioCard"
import { SCENARIOS } from "@/lib/calculus-explorer"
import type { ScenarioId } from "@/types/calculus-explorer"

interface HomeScreenProps {
  unlockedScenarios: Set<ScenarioId>
  onStartScenario: (scenarioId: ScenarioId) => void
}

export function HomeScreen({ unlockedScenarios, onStartScenario }: HomeScreenProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-2 text-center">
        <p className="text-[28px] font-bold">미분에 대한 이해</p>
        <h1 className="text-2xl font-bold">변화율 탐구 실험실</h1>
        <p className="text-sm text-muted-foreground">그래프를 움직이며 순간 기울기를 직접 발견하세요</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ScenarioCard
          scenario={SCENARIOS.car}
          isLocked={false}
          onStart={() => onStartScenario("car")}
        />
        <ScenarioCard
          scenario={SCENARIOS.tank}
          isLocked={!unlockedScenarios.has("tank")}
          onStart={() => onStartScenario("tank")}
        />
      </div>
    </div>
  )
}
