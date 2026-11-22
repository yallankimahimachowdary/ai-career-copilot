import React from "react"
import { CircularProgress } from "@/components/ui/progress"

export function ReadinessGauge({ score = 0, size = 100, strokeWidth = 8 }) {
  const roundScore = Math.round(score)

  const getColor = (s) => {
    if (s >= 80) return "var(--color-primary)" // Primary top score
    if (s >= 65) return "var(--color-primary-light)" // Secondary blue solid
    if (s >= 50) return "var(--color-warning)" // Amber warning
    return "var(--color-danger)" // Danger red
  }

  const getLabel = (s) => {
    if (s >= 85) return "Interview Ready"
    if (s >= 70) return "Solid Candidate"
    if (s >= 50) return "Moderate Gaps"
    return "High Prep Needed"
  }

  return (
    <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-card)]">
      <CircularProgress
        value={roundScore}
        size={size}
        strokeWidth={strokeWidth}
        label={`${roundScore}%`}
        sublabel="Readiness"
        color={getColor(roundScore)}
      />
      <div className="mt-2 text-center">
        <span className="text-xs font-bold text-[var(--color-text-primary)] block">{getLabel(roundScore)}</span>
        <span className="text-[10px] text-[var(--color-text-secondary)]">Diagnostic Readiness Index</span>
      </div>
    </div>
  )
}
