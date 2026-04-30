"use client"

import { ScenarioCard } from "./ScenarioCard"
import { SCENARIOS } from "@/lib/calculus-explorer"

interface HomeScreenProps {
  unlockedScenarios: Set<string>
  onStartScenario: (scenarioId: string) => void
}

export function HomeScreen({ unlockedScenarios, onStartScenario }: HomeScreenProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-bold">미분 직관 탐구 실험실</h1>
        <p className="text-sm text-muted-foreground">그래프를 움직이며 변화율을 직접 발견하세요</p>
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
