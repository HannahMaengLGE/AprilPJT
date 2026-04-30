"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"
import { SCENARIOS } from "@/lib/calculus-explorer"
import type { ScenarioId } from "@/types/calculus-explorer"

interface ScenarioCompleteProps {
  scenarioId: ScenarioId
  onHome: () => void
}

export function ScenarioComplete({ scenarioId, onHome }: ScenarioCompleteProps) {
  const scenario = SCENARIOS[scenarioId]

  return (
    <div className="min-h-screen bg-background p-6 flex items-center">
      <div className="mx-auto max-w-md w-full">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold bg-muted border-2 border-border">
            <Check className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold mb-1">시나리오 {scenarioId === "car" ? "1" : "2"} 완료!</h1>
          <p className="text-sm text-muted-foreground">{scenario.title} 탐구를 마쳤습니다</p>
        </div>

        <Card className="p-4 mb-6">
          <p className="text-xs font-bold mb-3 text-muted-foreground">이번 탐구에서 발견한 것들</p>
          <div className="space-y-2">
            {scenario.summaries.map((summary, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-foreground text-background flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                  ✓
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {summary}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Button onClick={onHome} className="w-full">
          홈으로 돌아가기
        </Button>
      </div>
    </div>
  )
}
