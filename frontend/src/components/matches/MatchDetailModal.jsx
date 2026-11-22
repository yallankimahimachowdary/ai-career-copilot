import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  MapPin,
  GraduationCap,
  Sparkles,
  Layers,
  BarChart2,
} from "lucide-react"
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { CircularProgress } from "@/components/ui/progress"
import { ShapWaterfall } from "./ShapWaterfall"
import { SkillComparison } from "./SkillComparison"
import { ScoreBreakdown } from "./ScoreBreakdown"
import { formatPercent } from "@/lib/utils"

export function MatchDetailModal({ match, resumeId, open, onOpenChange, onStartCoaching }) {
  const [activeTab, setActiveTab] = useState("shap")
  const navigate = useNavigate()

  if (!match) return null

  const fitPercent = Math.round((match.final_score || match.composite_score || 0) * 100)
  const skillsBreakdown = match.skills_breakdown || {}
  const features = match.features || {}
  const explanations = match.explanations || []

  const handleGoToCoach = () => {
    onOpenChange(false)
    if (onStartCoaching) {
      onStartCoaching(match)
    } else {
      navigate(`/coach?job_id=${match.job_id}`)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pr-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-wider">
                Rank #{match.rank || 1} Recommendation
              </span>
              {match.remote_allowed && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-surface-secondary)] text-[var(--color-success)] border border-[var(--color-border)]">
                  Remote Allowed
                </span>
              )}
            </div>
            <DialogTitle>{match.title}</DialogTitle>
            <DialogDescription className="flex items-center gap-3 mt-1 text-[var(--color-text-secondary)]">
              <span className="text-[var(--color-text-primary)] font-semibold">{match.company_name || "Not specified"}</span>
              <span className="flex items-center gap-1 text-[var(--color-text-secondary)]">
                <MapPin className="h-3 w-3" />
                {match.location || "Not specified"}
              </span>
              {match.work_type && <span className="text-[var(--color-text-muted)]">• {match.work_type}</span>}
            </DialogDescription>
          </div>

          <div className="flex items-center gap-3">
            <CircularProgress
              value={fitPercent}
              size={64}
              strokeWidth={6}
              label={`${fitPercent}%`}
              sublabel="Fit Score"
              color={fitPercent >= 80 ? "var(--color-success)" : fitPercent >= 60 ? "var(--color-primary)" : "var(--color-warning)"}
            />
          </div>
        </div>
      </DialogHeader>

      <div className="mt-6 space-y-6">
        {/* Model Ensemble Confidence Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-center">
            <span className="text-[11px] text-[var(--color-text-muted)] block">Final Fit Score</span>
            <span className="text-lg font-bold text-[var(--color-text-primary)] font-mono">
              {formatPercent(match.final_score)}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-center">
            <span className="text-[11px] text-[var(--color-text-muted)] block">XGBoost ML Score</span>
            <span className="text-lg font-bold text-[var(--color-text-primary)] font-mono">
              {formatPercent(match.xgboost_score)}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-center">
            <span className="text-[11px] text-[var(--color-text-muted)] block">Rule-Based Composite</span>
            <span className="text-lg font-bold text-[var(--color-text-primary)] font-mono">
              {formatPercent(match.composite_score)}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-center">
            <span className="text-[11px] text-[var(--color-text-muted)] block">Vector Semantic Sim</span>
            <span className="text-lg font-bold text-[var(--color-text-primary)] font-mono">
              {formatPercent(match.semantic_score)}
            </span>
          </div>
        </div>

        {/* Tab Navigation inside Modal */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="shap" className="text-xs">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              SHAP Explainability (XAI)
            </TabsTrigger>
            <TabsTrigger value="skills" className="text-xs">
              <Layers className="h-3.5 w-3.5 mr-1.5" />
              Skills Diagnostics
            </TabsTrigger>
            <TabsTrigger value="features" className="text-xs">
              <BarChart2 className="h-3.5 w-3.5 mr-1.5" />
              Features & Deficits
            </TabsTrigger>
          </TabsList>

          <TabsContent value="shap" className="pt-2">
            <ShapWaterfall explanations={explanations} />
          </TabsContent>

          <TabsContent value="skills" className="pt-2">
            <SkillComparison skillsBreakdown={skillsBreakdown} />
          </TabsContent>

          <TabsContent value="features" className="pt-2 space-y-4">
            <ScoreBreakdown features={features} />

            <div className="p-4 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs space-y-2">
              <h4 className="font-semibold text-[var(--color-text-primary)]">Tabular Feature Vector Passed to XGBoost:</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-[var(--color-text-primary)] font-mono">
                <div>
                  <span className="text-[var(--color-text-secondary)] block">Candidate Experience:</span>
                  <span className="text-[var(--color-text-primary)] font-semibold">{features.candidate_years_experience || 0} yrs</span>
                </div>
                <div>
                  <span className="text-[var(--color-text-secondary)] block">Job Required Experience:</span>
                  <span className="text-[var(--color-text-primary)] font-semibold">{features.job_required_years || 0} yrs</span>
                </div>
                <div>
                  <span className="text-[var(--color-text-secondary)] block">Experience Deficit:</span>
                  <span className={features.experience_deficit > 0 ? "text-[var(--color-error)] font-semibold" : "text-[var(--color-success)] font-semibold"}>
                    {features.experience_deficit || 0} yrs
                  </span>
                </div>
                <div>
                  <span className="text-[var(--color-text-secondary)] block">Penalty Factor:</span>
                  <span className="text-[var(--color-warning)] font-semibold">{features.experience_penalty || 0}</span>
                </div>
                <div>
                  <span className="text-[var(--color-text-secondary)] block">Title Overlap Score:</span>
                  <span className="text-[var(--color-text-primary)] font-semibold">{formatPercent(features.title_similarity)}</span>
                </div>
                <div>
                  <span className="text-[var(--color-text-secondary)] block">Education Ordinal Level:</span>
                  <span className="text-[var(--color-text-primary)] font-semibold">{features.education_level_match || 1.0}</span>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Modal Action CTA */}
        <div className="pt-4 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--color-text-secondary)]">
            Targeting this position? Practice tailored technical and behavioral questions.
          </p>
          <Button variant="default" onClick={handleGoToCoach} className="w-full sm:w-auto bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)]">
            <GraduationCap className="h-4 w-4 mr-2" />
            Launch Interview Coach for this Role
          </Button>
        </div>
      </div>
    </Dialog>
  )
}

export default MatchDetailModal
