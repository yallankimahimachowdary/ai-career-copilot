import React from "react"
import {
  CheckCircle,
  AlertOctagon,
  AlertTriangle,
  BookOpen,
  TrendingUp,
  ShieldAlert,
  Sparkles,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ReadinessGauge } from "./ReadinessGauge"
import { formatTitleCase } from "@/lib/utils"

export function SkillGapReport({ report, activeResume }) {
  if (!report) {
    return (
      <div className="p-12 text-center text-xs text-[var(--color-text-secondary)] border border-[var(--color-border)] rounded-xl bg-[var(--color-surface)]">
        No skill-gap diagnostic report loaded. Select a target job to generate.
      </div>
    )
  }

  const rawCandidateName =
    activeResume?.candidate_name ||
    activeResume?.parsed_data?.contact_info?.name ||
    report.candidate_name ||
    "Candidate"
  const candidateName = formatTitleCase(rawCandidateName)

  const executiveSummary = report.executive_summary
    ? (report.candidate_name && report.candidate_name !== candidateName
        ? report.executive_summary.replaceAll(report.candidate_name, candidateName)
        : report.executive_summary)
    : null

  const strengths = report.confirmed_strengths || []
  const criticalGaps = report.critical_gaps || []
  const growthGaps = report.growth_gaps || []
  const roadmap = report.learning_roadmap || []

  return (
    <div className="space-y-6">
      {/* Top Header Card with Readiness Gauge & Executive Summary */}
      <Card className="border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[var(--color-primary)] uppercase tracking-wider">
                  Diagnostic Assessment
                </span>
                <Badge variant="primary">Target: {report.job_title}</Badge>
              </div>

              <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
                Readiness Diagnostic for {candidateName}
              </h3>

              {executiveSummary && (
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed pt-1">
                  {executiveSummary}
                </p>
              )}
            </div>

            <div className="shrink-0 w-full md:w-auto flex justify-center">
              <ReadinessGauge score={report.overall_readiness_score || 75} size={110} strokeWidth={9} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Confirmed Strengths (Verified Qualifications) */}
      <Card className="border-[var(--color-border)] bg-[var(--color-surface)]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2 text-[var(--color-success)]">
              <CheckCircle className="h-4 w-4 text-[var(--color-success)]" />
              Confirmed Strengths & Matched Core Capabilities ({strengths.length})
            </CardTitle>
            <Badge variant="outline" className="text-[10px] bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/30">
              Verified Candidate Qualification
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {strengths.map((str, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-success)]/10 border border-[var(--color-success)]/30 text-xs text-[var(--color-success)] font-medium"
              >
                <CheckCircle className="h-3.5 w-3.5 text-[var(--color-success)] shrink-0" />
                <span>{str}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Critical Gaps (Model-Generated Recommendations) */}
      {criticalGaps.length > 0 && (
        <Card className="border-[var(--color-danger)]/30 bg-[var(--color-surface)]">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2 text-[var(--color-danger)]">
                <AlertOctagon className="h-4 w-4 text-[var(--color-danger)]" />
                Critical Must-Have Gaps ({criticalGaps.length})
              </CardTitle>
              <Badge variant="outline" className="text-[10px] bg-[var(--color-danger)]/10 text-[var(--color-danger)] border-[var(--color-danger)]/30">
                <Sparkles className="h-3 w-3 mr-1" />
                Model-Generated Recommendation
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {criticalGaps.map((gap, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/30 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[var(--color-text-primary)] text-sm">{gap.skill}</span>
                    <Badge variant="danger" className="text-[10px]">
                      {gap.importance} priority
                    </Badge>
                  </div>
                  <span className="text-xs text-[var(--color-text-secondary)] font-mono">{gap.category}</span>
                </div>
                <p className="text-xs text-[var(--color-danger)] leading-relaxed flex items-start gap-2">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--color-danger)] shrink-0 mt-0.5" />
                  <span>{gap.recommendation}</span>
                </p>

                {gap.learning_resources && gap.learning_resources.length > 0 && (
                  <div className="pt-2 border-t border-[var(--color-danger)]/20 space-y-1">
                    <span className="text-[11px] font-semibold text-[var(--color-danger)] block">Curated Learning Resources:</span>
                    <ul className="space-y-1 text-xs">
                      {gap.learning_resources.map((res, rIdx) => (
                        <li key={rIdx} className="flex items-center gap-1.5 text-[var(--color-danger)]">
                          <span className="text-[var(--color-danger)] font-bold">•</span>
                          {res.url ? (
                            <a
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[var(--color-primary)] hover:underline font-medium inline-flex items-center gap-1"
                            >
                              <span>{res.title || res.name || "Resource"}</span>
                              {res.provider && <span className="text-[10px] text-[var(--color-text-secondary)]">({res.provider})</span>}
                            </a>
                          ) : (
                            <span className="text-[var(--color-text-primary)] inline-flex items-center gap-1.5">
                              <span>{res.title || res.name || "Resource"}</span>
                              {res.provider && <span className="text-[10px] text-[var(--color-text-secondary)]">({res.provider})</span>}
                              <span className="text-[10px] text-[var(--color-text-muted)] italic">(No link available)</span>
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Growth Gaps */}
      {growthGaps.length > 0 && (
        <Card className="border-[var(--color-warning)]/30 bg-[var(--color-surface)]">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2 text-[var(--color-warning)]">
                <AlertTriangle className="h-4 w-4 text-[var(--color-warning)]" />
                Secondary / Nice-to-Have Growth Areas ({growthGaps.length})
              </CardTitle>
              <Badge variant="outline" className="text-[10px] bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/30">
                <Sparkles className="h-3 w-3 mr-1" />
                Suggested Development
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {growthGaps.map((gap, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[var(--color-text-primary)] text-sm">{gap.skill}</span>
                  <span className="text-xs text-[var(--color-text-secondary)] font-mono">{gap.category}</span>
                </div>
                <p className="text-xs text-[var(--color-warning)] leading-relaxed">{gap.recommendation}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Actionable Learning Roadmap */}
      {roadmap.length > 0 && (
        <Card className="border-[var(--color-border)] bg-[var(--color-surface)]">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2 text-[var(--color-primary)]">
              <TrendingUp className="h-4 w-4" />
              Actionable 7-to-10 Day Learning Roadmap
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {roadmap.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs text-[var(--color-text-primary)]"
                >
                  <div className="h-5 w-5 rounded-full bg-[var(--color-surface)] text-[var(--color-primary)] border border-[var(--color-border)] font-bold font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <span className="leading-relaxed pt-0.5">{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Employability & Scientific Disclaimer */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)]">
        <ShieldAlert className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong>Employability Notice:</strong> The readiness score and gap recommendations above are generated via algorithmic text and embedding comparison. They represent model-suggested preparation priorities and do not constitute a guarantee of employment, interview selection, or job offer.
        </div>
      </div>
    </div>
  )
}

export default SkillGapReport
