"use client"

import { useState } from "react"
import { HomeScreen } from "@/components/calculus-explorer/HomeScreen"
import { ExploreScreen } from "@/components/calculus-explorer/ExploreScreen"
import { SCENARIOS } from "@/lib/calculus-explorer"
import type { View } from "@/types/calculus-explorer"

export default function Page() {
  const [view, setView] = useState<View>({ type: "home" })
  const [unlockedScenarios, setUnlockedScenarios] = useState<Set<string>>(new Set(["car"]))
  const [currentStep, setCurrentStep] = useState<Record<string, number>>({
    car: 1,
    tank: 1,
  })

  const handleStartScenario = (scenarioId: string) => {
    setView({ type: "explore", scenarioId: scenarioId as "car" | "tank" })
  }

  const handleBack = () => {
    setView({ type: "home" })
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

  if (view.type === "explore") {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mx-auto max-w-4xl">
          <ExploreScreen
            scenarioId={view.scenarioId}
            onBack={handleBack}
            onStepComplete={(step) => {
              setCurrentStep((prev) => ({
                ...prev,
                [view.scenarioId]: step,
              }))
            }}
            onAllComplete={() => {
              setUnlockedScenarios((prev) => {
                const next = new Set(prev)
                if (view.scenarioId === "car") {
                  next.add("tank")
                }
                return next
              })
              setView({
                type: "scenario-complete",
                scenarioId: view.scenarioId,
              })
            }}
          />
        </div>
      </div>
    )
  }

  return <div>TODO: {view.type}</div>
}