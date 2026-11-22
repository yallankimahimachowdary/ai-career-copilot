import React from "react"
import {
  Award,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  BarChart,
  BookOpen,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { InterviewRubricRadar } from "./InterviewRubricRadar"

export function AnswerEvaluator({ evaluation }) {
  if (!evaluation) return null

  const { score = 0, grade = "good", strengths = [], weaknesses = [], improved_answer, rubric_breakdown = {} } = evaluation

  const getGradeBadge = (g) => {
    switch (g?.toLowerCase()) {
      case "excellent":
        return { label: "Excellent Answer", variant: "success" }
      case "good":
        return { label: "Strong Foundation", variant: "primary" }
      case "needs_improvement":
        return { label: "Needs More Depth", variant: "warning" }
      default:
        return { label: "Underdeveloped", variant: "danger" }
    }
  }

  const badge = getGradeBadge(grade)

  return (
    <Card className="border-[var(--color-border)] bg-[var(--color-surface)] shadow-lg space-y-4 animate-in fade-in duration-300">
      <CardHeader className="pb-3 border-b border-[var(--color-border)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] flex items-center justify-center font-bold text-lg font-mono">
              {score.toFixed(1)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-base text-[var(--color-text-primary)]">Coach Evaluation Scorecard</CardTitle>
                <Badge variant={badge.variant} className="text-[10px]">
                  {badge.label}
                </Badge>
              </div>
              <p className="text-xs text-[var(--color-text-secondary)]">Score computed across 4 core engineering interview rubrics</p>
            </div>
          </div>
          <div className="text-xs font-mono text-[var(--color-text-secondary)]">Scale: 0.0 - 10.0</div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-2">
        {/* Rubric Breakdown & Radar Visualisation */}
        {Object.keys(rubric_breakdown).length > 0 && (
          <div className="p-4 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] space-y-4">
            <h4 className="text-xs font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
              <BarChart className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              Rubric Dimension Breakdown & Radar Visualisation
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <InterviewRubricRadar rubric={rubric_breakdown} height={240} />
              </div>
              <div className="space-y-3">
                {Object.entries(rubric_breakdown).map(([dim, val]) => (
                  <div key={dim} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-[var(--color-text-secondary)] capitalize">{dim.replace(/_/g, " ")}</span>
                      <span className="font-mono text-[var(--color-text-primary)] font-bold">{val.toFixed(1)} / 10</span>
                    </div>
                    <Progress value={val} max={10} indicatorClassName="bg-[var(--color-primary)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Strengths & Weaknesses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strengths */}
          <div className="p-4 rounded-xl bg-[var(--color-success)]/10 border border-[var(--color-success)]/30 space-y-2">
            <h4 className="text-xs font-semibold text-[var(--color-success)] flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5 text-[var(--color-success)]" />
              Observed Strengths
            </h4>
            <ul className="space-y-1.5 text-xs text-[var(--color-success)]">
              {strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[var(--color-success)] font-bold">•</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses / Suggestions */}
          <div className="p-4 rounded-xl bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30 space-y-2">
            <h4 className="text-xs font-semibold text-[var(--color-warning)] flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 text-[var(--color-warning)]" />
              Areas for Improvement
            </h4>
            <ul className="space-y-1.5 text-xs text-[var(--color-warning)]">
              {weaknesses.map((w, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[var(--color-warning)] font-bold">•</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Improved Model Answer */}
        {improved_answer && (
          <div className="p-4 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] space-y-2">
            <h4 className="text-xs font-semibold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              How to Elevate This Answer (Model Response):
            </h4>
            <p className="text-xs text-[var(--color-text-primary)] leading-relaxed font-sans">{improved_answer}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
