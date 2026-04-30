"use client"

import { useEffect, useRef, useState } from "react"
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
const ORIGIN_X = PADDING + GRAPH_WIDTH / 2
const ORIGIN_Y = PADDING + GRAPH_HEIGHT / 2

function getScreenCoords(x: number, y: number, scenario: Scenario) {
  const [domainMin, domainMax] = scenario.domain
  const domainWidth = domainMax - domainMin
  const screenX = ORIGIN_X + ((x - domainMin) / domainWidth) * GRAPH_WIDTH
  const screenY = ORIGIN_Y - (y / 4) * GRAPH_HEIGHT
  return { screenX, screenY }
}

function getWorldCoords(screenX: number, screenY: number, scenario: Scenario) {
  const [domainMin, domainMax] = scenario.domain
  const domainWidth = domainMax - domainMin
  const x = domainMin + ((screenX - ORIGIN_X) / GRAPH_WIDTH) * domainWidth
  return x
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

  const curve = []
  const [domainMin, domainMax] = scenario.domain
  const domainWidth = domainMax - domainMin
  const stepCount = 100
  for (let i = 0; i <= stepCount; i++) {
    const t = i / stepCount
    const worldX = domainMin + t * domainWidth
    const worldY = scenario.fn(worldX)
    const { screenX, screenY } = getScreenCoords(worldX, worldY, scenario)
    curve.push([screenX, screenY])
  }

  const currentY = scenario.fn(x)
  const { screenX, screenY } = getScreenCoords(x, currentY, scenario)

  const slope = slopeAt(scenario, x)
  const tangentSlope = scenario.derivative(x)
  const tangentStartX = ORIGIN_X
  const tangentStartY = screenY - tangentSlope * (tangentStartX - screenX) * GRAPH_WIDTH / domainWidth / 4
  const tangentEndX = ORIGIN_X + GRAPH_WIDTH
  const tangentEndY = screenY - tangentSlope * (tangentEndX - screenX) * GRAPH_WIDTH / domainWidth / 4

  const handleMouseDown = () => {
    dragRef.current = true
    setIsDragging(true)
  }

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!dragRef.current || !svgRef.current) return

    const svg = svgRef.current
    const rect = svg.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const worldX = getWorldCoords(mouseX, 0, scenario)
    const [domainMin, domainMax] = scenario.domain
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
      className="border border-border rounded bg-background"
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
      <line x1={ORIGIN_X} y1={PADDING} x2={ORIGIN_X} y2={ORIGIN_Y + GRAPH_HEIGHT / 2} stroke="#ccc" strokeWidth="1.5" />
      <line x1={PADDING} y1={ORIGIN_Y} x2={ORIGIN_X + GRAPH_WIDTH / 2} y2={ORIGIN_Y} stroke="#ccc" strokeWidth="1.5" />
      <polygon points={`${ORIGIN_X},${PADDING - 4} ${ORIGIN_X - 4},${PADDING + 4} ${ORIGIN_X + 4},${PADDING + 4}`} fill="#ccc" />
      <polygon points={`${ORIGIN_X + GRAPH_WIDTH / 2 + 4},${ORIGIN_Y} ${ORIGIN_X + GRAPH_WIDTH / 2 - 4},${ORIGIN_Y - 4} ${ORIGIN_X + GRAPH_WIDTH / 2 - 4},${ORIGIN_Y + 4}`} fill="#ccc" />
      <text x={ORIGIN_X + 8} y={PADDING + 10} fontSize="10" fill="#bbb">y</text>
      <text x={ORIGIN_X + GRAPH_WIDTH / 2 + 8} y={ORIGIN_Y + 14} fontSize="10" fill="#bbb">x</text>

      {/* Curve */}
      <polyline
        points={curve.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke="#888"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Tangent line */}
      <line
        x1={tangentStartX}
        y1={tangentStartY}
        x2={tangentEndX}
        y2={tangentEndY}
        stroke="#555"
        strokeWidth="1.5"
      />

      {/* Point */}
      <circle
        cx={screenX}
        cy={screenY}
        r="7"
        fill="white"
        stroke="#555"
        strokeWidth="2"
      />
    </svg>
  )
}
