import React from "react"
import { formatPercent } from "@/lib/utils"

export function ScoreBreakdown({ features = {} }) {
  const mustHave = features.must_have_skill_match || 0
  const expMatch = features.experience_penalty
    ? Math.max(0, 1 - features.experience_penalty * 3)
    : Math.min(1, (features.candidate_years_experience || 0) / Math.max(1, features.job_required_years || 1))
  const eduMatch = features.education_level_match != null ? features.education_level_match : 1.0

  const items = [
    {
      label: "Skills Alignment",
      value: mustHave,
      color: "bg-[var(--color-primary)]",
      text: formatPercent(mustHave),
    },
    {
      label: "Experience Fit",
      value: Math.min(1, Math.max(0, expMatch)),
      color: expMatch >= 0.75 ? "bg-[var(--color-success)]" : expMatch >= 0.4 ? "bg-[var(--color-warning)]" : "bg-[var(--color-error)]",
      text: formatPercent(expMatch),
    },
    {
      label: "Education Match",
      value: eduMatch,
      color: "bg-[var(--color-text-secondary)]",
      text: formatPercent(eduMatch),
    },
  ]

  return (
    <div className="space-y-2.5">
      {items.map((item, idx) => (
        <div key={idx} className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-[var(--color-text-secondary)]">{item.label}</span>
            <span className="text-[var(--color-text-primary)] font-mono font-semibold">{item.text}</span>
          </div>
          <div className="h-1.5 w-full bg-[var(--color-surface-secondary)] rounded-full overflow-hidden">
            <div
              className={`h-full ${item.color} rounded-full transition-all duration-500`}
              style={{ width: `${Math.round(item.value * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default ScoreBreakdown
