"use client"

import { useState } from "react"
import { HomeScreen } from "@/components/calculus-explorer/HomeScreen"
import type { View } from "@/types/calculus-explorer"

export default function Page() {
  const [view, setView] = useState<View>({ type: "home" })
  const [unlockedScenarios, setUnlockedScenarios] = useState<Set<string>>(new Set(["car"]))

  const handleStartScenario = (scenarioId: string) => {
    setView({ type: "explore", scenarioId: scenarioId as "car" | "tank" })
  }

  if (view.type === "home") {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mx-auto max-w-2xl">
          <HomeScreen
            unlockedScenarios={unlockedScenarios}
            onStartScenario={handleStartScenario}
          />
        </div>
      </div>
    )
  }

  return <div>TODO: {view.type}</div>
}