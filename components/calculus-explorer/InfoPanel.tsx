"use client"

import { Card } from "@/components/ui/card"

interface InfoPanelProps {
  slope: number | null
  x: number | null
  hasStarted: boolean
}

export function InfoPanel({ slope, x, hasStarted }: InfoPanelProps) {
  return (
    <Card className="p-4">
      {!hasStarted ? (
        <div>
          <p className="text-xs text-muted-foreground mb-1">기울기 · x값</p>
          <p className="text-sm text-muted-foreground">점을 움직여 보세요</p>
        </div>
      ) : (
        <div className="flex gap-5">
          <div>
            <p className="text-xs text-muted-foreground mb-1">기울기</p>
            <p className="text-2xl font-bold">{slope?.toFixed(1)}</p>
          </div>
          <div className="border-l border-border pl-5">
            <p className="text-xs text-muted-foreground mb-1">x값</p>
            <p className="text-2xl font-bold">{x?.toFixed(1)}</p>
          </div>
        </div>
      )}
    </Card>
  )
}
