import React from "react"
import {
  MapPin,
  Sparkles,
  ChevronRight,
  Building,
  Clock,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CircularProgress } from "@/components/ui/progress"

export function JobMatchCard({ match, onSelect }) {
  const fitScore = Math.round((match.final_score || match.composite_score || 0) * 100)
  const skillsBreakdown = match.skills_breakdown || {}
  const matchedSkills = skillsBreakdown.matched_skills || []
  const missingMustHave = skillsBreakdown.missing_must_have || []
  const topShap = match.explanations?.[0]

  const getScoreBadge = (score) => {
    if (score >= 80) return { label: "Strong Fit", variant: "success" }
    if (score >= 65) return { label: "Moderate Fit", variant: "primary" }
    return { label: "Stretch Role", variant: "warning" }
  }

  const badgeInfo = getScoreBadge(fitScore)
  const freshness = match.freshness_status || match.freshness || "fresh"
  const isInactive = match.is_active === false || freshness === "expired" || freshness === "inactive"

  const getFreshnessBadge = (status) => {
    switch (status) {
      case "fresh":
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--color-success)] bg-[var(--color-surface-secondary)] border border-[var(--color-border)] px-2 py-0.5 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" />
            Fresh
          </span>
        )
      case "stale":
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--color-warning)] bg-[var(--color-surface-secondary)] border border-[var(--color-border)] px-2 py-0.5 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning)]" />
            Stale
          </span>
        )
      case "expired":
      case "inactive":
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--color-error)] bg-[var(--color-surface-secondary)] border border-[var(--color-border)] px-2 py-0.5 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-error)]" />
            {status === "expired" ? "Expired" : "Inactive"}
          </span>
        )
      default:
        return null
    }
  }

  return (
    <Card className={`hover:border-[var(--color-primary)]/50 hover:shadow-[var(--shadow-raised)] transition-all duration-200 group bg-[var(--color-surface)] border-[var(--color-border)] ${isInactive ? "opacity-75 bg-[var(--color-surface-secondary)]/50" : ""}`}>
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Main Job Info */}
          <div className="space-y-3 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-[var(--color-text-muted)]">#{match.rank || 1}</span>
              <Badge variant={badgeInfo.variant}>{badgeInfo.label}</Badge>
              {getFreshnessBadge(freshness)}
              {match.remote_allowed && (
                <Badge variant="outline" className="text-[var(--color-success)] bg-[var(--color-surface)] border-[var(--color-border)] text-[11px]">
                  Remote
                </Badge>
              )}
              {match.work_type && (
                <span className="text-xs text-[var(--color-text-secondary)] font-medium">{match.work_type}</span>
              )}
              {match.published_at && (
                <span className="flex items-center gap-1 text-[11px] text-[var(--color-text-muted)] font-mono">
                  <Clock className="h-3 w-3" />
                  {new Date(match.published_at).toLocaleDateString()}
                </span>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                  {match.title}
                </h3>
                {isInactive && (
                  <span className="text-[10px] font-mono text-[var(--color-error)] bg-[var(--color-surface-secondary)] border border-[var(--color-border)] px-1.5 py-0.5 rounded">
                    Not currently accepting
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--color-text-secondary)] mt-1">
                <span className="font-semibold text-[var(--color-text-primary)] flex items-center gap-1">
                  <Building className="h-3.5 w-3.5 text-[var(--color-text-secondary)]" />
                  {match.company_name || "Not specified"}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[var(--color-text-secondary)]" />
                  {match.location || "Not specified"}
                </span>
              </div>
            </div>

            {/* Matched vs Missing Skills Preview */}
            <div className="space-y-1.5 pt-1">
              <div className="flex flex-wrap items-center gap-1 text-xs">
                <span className="text-[var(--color-text-secondary)] text-[11px] font-medium mr-1">Matched:</span>
                {matchedSkills.slice(0, 4).map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md bg-[var(--color-surface-secondary)] text-[var(--color-success)] text-[11px] font-medium border border-[var(--color-border)]"
                  >
                    {s}
                  </span>
                ))}
                {matchedSkills.length > 4 && (
                  <span className="text-[10px] text-[var(--color-text-muted)]">+{matchedSkills.length - 4}</span>
                )}
              </div>

              {missingMustHave.length > 0 && (
                <div className="flex flex-wrap items-center gap-1 text-xs">
                  <span className="text-[var(--color-text-secondary)] text-[11px] font-medium mr-1">Gaps:</span>
                  {missingMustHave.slice(0, 3).map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-[var(--color-surface-secondary)] text-[var(--color-error)] text-[11px] font-medium border border-[var(--color-border)]"
                    >
                      {s}
                    </span>
                  ))}
                  {missingMustHave.length > 3 && (
                    <span className="text-[10px] text-[var(--color-text-muted)]">+{missingMustHave.length - 3}</span>
                  )}
                </div>
              )}
            </div>

            {/* Primary SHAP Explanation Driver Quote */}
            {topShap && (
              <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] bg-[var(--color-surface-secondary)] p-2.5 rounded-lg border border-[var(--color-border)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0" />
                <span className="truncate">
                  <strong className="text-[var(--color-text-primary)]">{topShap.display_name}:</strong> {topShap.description}
                </span>
              </div>
            )}
          </div>

          {/* Right Side: Score Gauge & CTA Button */}
          <div className="flex sm:flex-row lg:flex-col items-center justify-between lg:justify-center gap-4 shrink-0 border-t sm:border-t-0 sm:border-l border-[var(--color-border)] pt-4 sm:pt-0 sm:pl-6">
            <CircularProgress
              value={fitScore}
              size={76}
              strokeWidth={7}
              label={`${fitScore}%`}
              sublabel="Fit Index"
              color={fitScore >= 80 ? "var(--color-success)" : fitScore >= 65 ? "var(--color-primary)" : "var(--color-warning)"}
            />

            <Button
              variant="outline"
              size="sm"
              onClick={() => onSelect(match)}
              className="hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-inverse)] transition-all w-full sm:w-auto"
            >
              <span>Explain Fit & SHAP</span>
              <ChevronRight className="h-3.5 w-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default JobMatchCard
