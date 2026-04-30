"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { slopeAt } from "@/lib/calculus-explorer"
import type { Scenario } from "@/types/calculus-explorer"

interface FunctionGraphProps {
  scenario: Scenario
  x: number
  onXChange: (x: number) => void
  onSlopeChange: (slope: number) => void
}

const CANVAS_WIDTH = 280
const CANVAS_HEIGHT = 280
const PADDING = 20
const GRAPH_WIDTH = CANVAS_WIDTH - 2 * PADDING
const GRAPH_HEIGHT = CANVAS_HEIGHT - 2 * PADDING

interface Viewport {
  domain: [number, number]
  yRange: [number, number]
}

function computeYRange(scenario: Scenario): [number, number] {
  const [domainMin, domainMax] = scenario.domain
  let yMin = Infinity
  let yMax = -Infinity
  const samples = 100
  for (let i = 0; i <= samples; i++) {
    const t = i / samples
    const x = domainMin + t * (domainMax - domainMin)
    const y = scenario.fn(x)
    if (y < yMin) yMin = y
    if (y > yMax) yMax = y
  }
  yMin = Math.min(yMin, 0)
  yMax = Math.max(yMax, 0)
  const range = yMax - yMin
  const pad = range > 0 ? range * 0.1 : 1
  return [yMin - pad, yMax + pad]
}

function toScreen(x: number, y: number, viewport: Viewport) {
  const [domainMin, domainMax] = viewport.domain
  const [yMin, yMax] = viewport.yRange
  const screenX = PADDING + ((x - domainMin) / (domainMax - domainMin)) * GRAPH_WIDTH
  const screenY = PADDING + GRAPH_HEIGHT - ((y - yMin) / (yMax - yMin)) * GRAPH_HEIGHT
  return { screenX, screenY }
}

function fromScreenX(screenX: number, viewport: Viewport): number {
  const [domainMin, domainMax] = viewport.domain
  return domainMin + ((screenX - PADDING) / GRAPH_WIDTH) * (domainMax - domainMin)
}

export function FunctionGraph({
  scenario,
  x,
  onXChange,
  onSlopeChange,
}: FunctionGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef(false)

  const viewport = useMemo<Viewport>(
    () => ({
      domain: scenario.domain,
      yRange: computeYRange(scenario),
    }),
    [scenario]
  )

  const [domainMin, domainMax] = viewport.domain

  // Curve points
  const curve: [number, number][] = []
  const stepCount = 100
  for (let i = 0; i <= stepCount; i++) {
    const t = i / stepCount
    const worldX = domainMin + t * (domainMax - domainMin)
    const worldY = scenario.fn(worldX)
    const { screenX, screenY } = toScreen(worldX, worldY, viewport)
    curve.push([screenX, screenY])
  }

  // Current point
  const currentY = scenario.fn(x)
  const { screenX: pointScreenX, screenY: pointScreenY } = toScreen(
    x,
    currentY,
    viewport
  )

  // Slope
  const slope = slopeAt(scenario, x)
  const tangentSlope = scenario.derivative(x)

  // Tangent line: from x=domainMin to x=domainMax in world coords
  const tangentLeftWorldY = currentY + tangentSlope * (domainMin - x)
  const tangentRightWorldY = currentY + tangentSlope * (domainMax - x)
  const { screenX: tangentLeftX, screenY: tangentLeftY } = toScreen(
    domainMin,
    tangentLeftWorldY,
    viewport
  )
  const { screenX: tangentRightX, screenY: tangentRightY } = toScreen(
    domainMax,
    tangentRightWorldY,
    viewport
  )

  // Axes positions
  const yAxisScreenX = PADDING + ((0 - domainMin) / (domainMax - domainMin)) * GRAPH_WIDTH
  const [yMin, yMax] = viewport.yRange
  const xAxisScreenY = PADDING + GRAPH_HEIGHT - ((0 - yMin) / (yMax - yMin)) * GRAPH_HEIGHT
  const yAxisVisible = yAxisScreenX >= PADDING && yAxisScreenX <= PADDING + GRAPH_WIDTH
  const xAxisVisible = xAxisScreenY >= PADDING && xAxisScreenY <= PADDING + GRAPH_HEIGHT

  const handleMouseDown = () => {
    dragRef.current = true
    setIsDragging(true)
  }

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!dragRef.current || !svgRef.current) return

    const svg = svgRef.current
    const rect = svg.getBoundingClientRect()
    const mouseX = ((e.clientX - rect.left) / rect.width) * CANVAS_WIDTH
    const worldX = fromScreenX(mouseX, viewport)
    const clampedX = Math.max(domainMin, Math.min(domainMax, worldX))
    onXChange(clampedX)
  }

  const handleMouseUp = () => {
    dragRef.current = false
    setIsDragging(false)
  }

  useEffect(() => {
    onSlopeChange(slope)
  }, [slope, onSlopeChange])

  useEffect(() => {
    window.addEventListener("mouseup", handleMouseUp)
    return () => window.removeEventListener("mouseup", handleMouseUp)
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
      className="border border-border rounded bg-background w-full"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
    >
      {/* Grid */}
      <defs>
        <pattern
          id={`grid-${scenario.id}`}
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#f0f0f0" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width={CANVAS_WIDTH} height={CANVAS_HEIGHT} fill={`url(#grid-${scenario.id})`} />

      {/* Axes */}
      {yAxisVisible && (
        <>
          <line
            x1={yAxisScreenX}
            y1={PADDING}
            x2={yAxisScreenX}
            y2={PADDING + GRAPH_HEIGHT}
            stroke="#ccc"
            strokeWidth="1.5"
          />
          <polygon
            points={`${yAxisScreenX},${PADDING - 4} ${yAxisScreenX - 4},${PADDING + 4} ${yAxisScreenX + 4},${PADDING + 4}`}
            fill="#ccc"
          />
          <text x={yAxisScreenX + 6} y={PADDING + 10} fontSize="10" fill="#bbb">y</text>
        </>
      )}
      {xAxisVisible && (
        <>
          <line
            x1={PADDING}
            y1={xAxisScreenY}
            x2={PADDING + GRAPH_WIDTH}
            y2={xAxisScreenY}
            stroke="#ccc"
            strokeWidth="1.5"
          />
          <polygon
            points={`${PADDING + GRAPH_WIDTH + 4},${xAxisScreenY} ${PADDING + GRAPH_WIDTH - 4},${xAxisScreenY - 4} ${PADDING + GRAPH_WIDTH - 4},${xAxisScreenY + 4}`}
            fill="#ccc"
          />
          <text x={PADDING + GRAPH_WIDTH - 8} y={xAxisScreenY + 14} fontSize="10" fill="#bbb">x</text>
        </>
      )}

      {/* Curve */}
      <polyline
        points={curve.map(([cx, cy]) => `${cx},${cy}`).join(" ")}
        fill="none"
        stroke="#888"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Tangent line (clipped to graph area) */}
      <line
        x1={tangentLeftX}
        y1={tangentLeftY}
        x2={tangentRightX}
        y2={tangentRightY}
        stroke="#555"
        strokeWidth="1.5"
        strokeDasharray="4 2"
        clipPath={`inset(0 round 0)`}
      />

      {/* Point */}
      <circle
        cx={pointScreenX}
        cy={pointScreenY}
        r="7"
        fill="white"
        stroke="#555"
        strokeWidth="2"
      />
    </svg>
  )
}
