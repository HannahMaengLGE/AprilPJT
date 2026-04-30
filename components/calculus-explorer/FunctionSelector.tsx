"use client"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { CarVariant, CarVariantId } from "@/types/calculus-explorer"

interface FunctionSelectorProps {
  variants: CarVariant[]
  selectedId: CarVariantId
  onChange: (id: CarVariantId) => void
}

export function FunctionSelector({
  variants,
  selectedId,
  onChange,
}: FunctionSelectorProps) {
  return (
    <Card className="p-3">
      <p className="mb-2 text-xs font-bold">차의 속도 프로필 선택</p>
      <RadioGroup
        value={selectedId}
        onValueChange={(value) => onChange(value as CarVariantId)}
        className="gap-2"
      >
        {variants.map((variant) => (
          <div key={variant.id} className="flex items-center gap-2">
            <RadioGroupItem
              value={variant.id}
              id={`variant-${variant.id}`}
            />
            <Label
              htmlFor={`variant-${variant.id}`}
              className="cursor-pointer text-sm"
            >
              {variant.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </Card>
  )
}
