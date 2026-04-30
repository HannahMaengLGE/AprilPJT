"use client"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface VariantOption<TId extends string> {
  id: TId
  label: string
}

interface FunctionSelectorProps<TId extends string> {
  title: string
  variants: VariantOption<TId>[]
  selectedId: TId
  onChange: (id: TId) => void
}

export function FunctionSelector<TId extends string>({
  title,
  variants,
  selectedId,
  onChange,
}: FunctionSelectorProps<TId>) {
  return (
    <Card className="p-3">
      <p className="mb-2 text-xs font-bold">{title}</p>
      <RadioGroup
        value={selectedId}
        onValueChange={(value) => onChange(value as TId)}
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
