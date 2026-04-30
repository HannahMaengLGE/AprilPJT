"use client"

import { useState } from "react"
import { HomeScreen } from "@/components/calculus-explorer/HomeScreen"
import { ExploreScreen } from "@/components/calculus-explorer/ExploreScreen"
import { ScenarioComplete } from "@/components/calculus-explorer/ScenarioComplete"
import { FinalComplete } from "@/components/calculus-explorer/FinalComplete"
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
    const exploreView = view as Extract<View, { type: "explore" }>
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mx-auto max-w-4xl">
          <ExploreScreen
            scenarioId={exploreView.scenarioId}
            onBack={handleBack}
            onStepComplete={(step) => {
              setCurrentStep((prev) => ({
                ...prev,
                [exploreView.scenarioId]: step,
              }))
            }}
            onAllComplete={() => {
              setUnlockedScenarios((prev) => {
                const next = new Set(prev)
                if (exploreView.scenarioId === "car") {
                  next.add("tank")
                }
                return next
              })
              setView({
                type: "scenario-complete",
                scenarioId: exploreView.scenarioId,
              })
            }}
          />
        </div>
      </div>
    )
  }

  if (view.type === "scenario-complete") {
    const completeView = view as Extract<View, { type: "scenario-complete" }>
    return (
      <ScenarioComplete
        scenarioId={completeView.scenarioId}
        onHome={() => {
          if (completeView.scenarioId === "car") {
            setView({ type: "home" })
          } else if (completeView.scenarioId === "tank") {
            setView({ type: "all-complete" })
          } else {
            setView({ type: "home" })
          }
        }}
      />
    )
  }

  if (view.type === "all-complete") {
    return (
      <FinalComplete
        onHome={() => {
          setView({ type: "home" })
        }}
      />
    )
  }

  const exhaustive: never = view
  return exhaustive
}