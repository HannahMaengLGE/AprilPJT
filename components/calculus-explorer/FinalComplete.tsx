"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

interface FinalCompleteProps {
  onHome: () => void
}

export function FinalComplete({ onHome }: FinalCompleteProps) {
  return (
    <div className="min-h-screen bg-background p-6 flex items-center">
      <div className="mx-auto max-w-md w-full">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl bg-muted border-2 border-border">
            <Star className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold mb-1">모든 탐구를 완료했습니다!</h1>
          <p className="text-sm text-muted-foreground">두 시나리오에서 발견한 것을 정리해봐요</p>
        </div>

        <Card className="p-4 mb-4">
          <p className="text-xs font-bold mb-3 text-muted-foreground">두 탐구에서 공통으로 발견한 것</p>
          <div className="space-y-2 text-xs leading-relaxed text-muted-foreground">
            <p>· 롤러코스터: 트랙의 경사도가 위치마다 다르다</p>
            <p>· 물탱크: 차오르는 속도가 시간마다 다르다</p>
            <p>· 두 경우 모두 그래프의 접선 기울기가 그 순간의 변화율을 나타낸다</p>
          </div>
        </Card>

        <Card className="p-4 mb-6 border-2 border-foreground/50">
          <p className="text-xs text-muted-foreground mb-2">이것이 바로</p>
          <p className="text-3xl font-bold mb-3">미분</p>
          <p className="text-xs leading-relaxed text-muted-foreground mb-3">
            함수의 한 점에서 순간 변화율, 즉 접선의 기울기를 구하는 것을 <strong>미분</strong>이라고 합니다.
          </p>
          <div className="mt-3 p-3 rounded bg-muted text-sm text-center font-mono text-xs">
            f'(x) = lim(h→0) [f(x+h) − f(x)] / h
          </div>
        </Card>

        <Button onClick={onHome} className="w-full">
          홈으로 돌아가기
        </Button>
      </div>
    </div>
  )
}
