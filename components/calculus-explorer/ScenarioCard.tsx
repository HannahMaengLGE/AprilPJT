"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Lock, Mountain, Droplet } from "lucide-react"
import type { Scenario } from "@/types/calculus-explorer"

interface ScenarioCardProps {
  scenario: Scenario
  isLocked: boolean
  onStart: () => void
}

export function ScenarioCard({ scenario, isLocked, onStart }: ScenarioCardProps) {
  return (
    <Card className="p-4">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background">
          {scenario.id === "car" ? <Mountain className="h-5 w-5" /> : <Droplet className="h-5 w-5" />}
        </div>
        <div>
          <p className="text-xs text-muted-foreground">시나리오 {scenario.id === "car" ? "1" : "2"}</p>
          <p className="font-bold">{scenario.title}</p>
        </div>
      </div>
      <p className="mb-4 text-xs text-muted-foreground">{scenario.description}</p>
      <Button
        onClick={onStart}
        disabled={isLocked}
        className="w-full"
        variant={isLocked ? "secondary" : "default"}
      >
        {isLocked ? (
          <span className="flex items-center gap-2">
            <Lock className="h-3 w-3" />
            시나리오 1 완료 후 열림
          </span>
        ) : (
          "시작하기"
        )}
      </Button>
    </Card>
  )
}
