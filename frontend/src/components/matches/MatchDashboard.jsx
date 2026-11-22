import React, { useState } from "react"
import {
  Search,
  Sparkles,
  Loader2,
  AlertCircle,
  Calendar,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { JobMatchCard } from "./JobMatchCard"
import { MatchDetailModal } from "./MatchDetailModal"

export function MatchDashboard({
  matches = [],
  isLoading,
  error,
  matchUnavailable = false,
  noMatchingJobs = false,
  isDemoMatches = false,
  dataAsOf = "2026-10-19",
  activeResume,
  onRunMatch,
  onStartCoaching,
}) {
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [locationFilter, setLocationFilter] = useState("")
  const [remoteOnly, setRemoteOnly] = useState(false)
  const [minScore, setMinScore] = useState(0)

  // Filter client-side if matches already returned
  const filteredMatches = matches.filter((m) => {
    const finalScore = (m.final_score || m.composite_score || 0) * 100
    if (finalScore < minScore) return false
    if (remoteOnly && !m.remote_allowed) return false
    if (locationFilter.trim()) {
      const q = locationFilter.toLowerCase()
      const loc = (m.location || "").toLowerCase()
      const comp = (m.company_name || "").toLowerCase()
      const tit = (m.title || "").toLowerCase()
      if (!loc.includes(q) && !comp.includes(q) && !tit.includes(q)) return false
    }
    return true
  })

  const handleCardClick = (match) => {
    setSelectedMatch(match)
    setModalOpen(true)
  }

  const handleRunSearch = () => {
    if (onRunMatch) {
      onRunMatch({
        location: locationFilter || undefined,
        remote_only: remoteOnly,
        min_score: minScore / 100,
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls & Filter Bar */}
      <Card className="border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
        <CardContent className="p-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Location or Keyword Filter */}
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-3 text-[var(--color-text-muted)]" />
                <Input
                  placeholder="Filter location, company, role..."
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Min Score Slider */}
              <div className="flex flex-col justify-center px-2 space-y-1">
                <div className="flex justify-between text-xs text-[var(--color-text-secondary)]">
                  <span>Min Score:</span>
                  <span className="font-mono text-[var(--color-text-primary)] font-semibold">{minScore}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  step="5"
                  value={minScore}
                  onChange={(e) => setMinScore(Number(e.target.value))}
                  className="w-full accent-[var(--color-primary)] cursor-pointer h-1.5 bg-[var(--color-surface-secondary)] rounded-lg"
                />
              </div>

              {/* Remote Only Toggle */}
              <div className="flex items-center gap-2 px-2">
                <label className="flex items-center gap-2 text-xs text-[var(--color-text-primary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remoteOnly}
                    onChange={(e) => setRemoteOnly(e.target.checked)}
                    className="rounded border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)] focus:ring-[var(--color-link)] h-4 w-4"
                  />
                  <span>Remote roles only</span>
                </label>
              </div>
            </div>

            {/* Run Match Action Button */}
            <Button
              variant="primary"
              onClick={handleRunSearch}
              disabled={isLoading || !activeResume}
              className="shrink-0"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  <span>Computing SHAP & Fits...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  <span>Find My Top Matches</span>
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filtered Matches Count & Data Freshness Header */}
      <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)] px-1">
        {dataAsOf ? (
          <span className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--color-text-muted)] bg-[var(--color-surface-secondary)] border border-[var(--color-border)] px-2.5 py-1 rounded-full">
            <Calendar className="h-3 w-3 text-[var(--color-text-muted)]" />
            Data as of {dataAsOf}
          </span>
        ) : <div />}
        {filteredMatches.length > 0 && (
          <span>Showing {filteredMatches.length} position{filteredMatches.length === 1 ? "" : "s"}</span>
        )}
      </div>

      {/* Demo Data Notice */}
      {isDemoMatches && !error && (
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs text-[var(--color-warning)] shadow-xs">
          <Sparkles className="h-4 w-4 shrink-0 text-[var(--color-warning)]" />
          <div>
            <span className="font-bold uppercase tracking-wider text-[10px] bg-[var(--color-surface)] text-[var(--color-warning)] border border-[var(--color-border)] px-1.5 py-0.5 rounded mr-2">Demo Data</span>
            <span>Displaying illustrative sample job opportunities and TreeSHAP feature attributions for demonstration.</span>
          </div>
        </div>
      )}

      {/* Match Unavailable Banner */}
      {matchUnavailable && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-warning)] text-sm text-[var(--color-warning)] shadow-xs" role="alert">
          <AlertCircle className="h-5 w-5 text-[var(--color-warning)] shrink-0" />
          <div>
            <span className="font-semibold">Matching Unavailable: </span>
            <span>Job matching is currently unavailable. The database or vector matcher encountered an issue. Please try again later.</span>
          </div>
        </div>
      )}

      {/* Error Banner with Retry */}
      {error && !matchUnavailable && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-error)] text-sm text-[var(--color-error)]">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-[var(--color-error)]" />
            <div>
              <span className="font-semibold">Matching Service Error: </span>
              <span>{error}</span>
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={handleRunSearch}
            className="border-[var(--color-error)] text-[var(--color-error)] hover:bg-[var(--color-surface)] shrink-0 self-start sm:self-auto"
          >
            Retry Matching
          </Button>
        </div>
      )}

      {/* Active Resume Context Notice */}
      {!activeResume && (
        <div className="p-8 text-center rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] space-y-2">
          <p className="text-sm font-medium text-[var(--color-text-primary)]">No active candidate profile loaded</p>
          <p className="text-xs text-[var(--color-text-secondary)]">
            Please upload a resume in the "Resume & Profile" tab or click "Load Demo Profile" in the top bar.
          </p>
        </div>
      )}

      {/* Matches List */}
      {isLoading ? (
        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] flex items-center gap-3">
            <Loader2 className="h-5 w-5 text-[var(--color-primary)] animate-spin shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[var(--color-text-primary)]">Running Hybrid Matcher & TreeSHAP Engine</p>
              <p className="text-[11px] text-[var(--color-text-secondary)]">
                Querying vector embeddings, re-ranking with XGBoost, and computing Shapley feature attribution...
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-32 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 animate-pulse flex flex-col justify-between"
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-2 w-2/3">
                    <div className="h-4 bg-[var(--color-surface-secondary)] rounded w-3/4" />
                    <div className="h-3 bg-[var(--color-surface-secondary)]/50 rounded w-1/2" />
                  </div>
                  <div className="h-10 w-10 rounded-full bg-[var(--color-surface-secondary)]" />
                </div>
                <div className="flex gap-2">
                  <div className="h-5 bg-[var(--color-surface-secondary)] rounded w-16" />
                  <div className="h-5 bg-[var(--color-surface-secondary)] rounded w-20" />
                  <div className="h-5 bg-[var(--color-surface-secondary)] rounded w-14" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : filteredMatches.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)] px-1">
            <span>
              Displaying <strong className="text-[var(--color-text-primary)]">{filteredMatches.length}</strong> ranked opportunities
            </span>
            <span>Two-stage retrieval (semantic + XGBoost Re-rank)</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredMatches.map((match) => (
              <JobMatchCard key={match.job_id} match={match} onSelect={handleCardClick} />
            ))}
          </div>
        </div>
      ) : activeResume ? (
        <div className="p-12 text-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] space-y-3">
          <Sparkles className="h-8 w-8 text-[var(--color-primary)] mx-auto" />
          {noMatchingJobs || (matches.length === 0 && !locationFilter.trim() && !remoteOnly && minScore === 0) ? (
            <>
              <p className="text-sm font-semibold text-[var(--color-text-primary)]">No matching jobs qualify for this profile in our database.</p>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Our indexing did not identify job postings meeting the alignment criteria. Try updating your candidate skills or check back as new opportunities are ingested.
              </p>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-[var(--color-text-primary)]">No matches found matching these filters.</p>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Try lowering your minimum score threshold or clearing location filters.
              </p>
            </>
          )}
        </div>
      ) : null}

      {/* Modal for Deep Dive & SHAP */}
      <MatchDetailModal
        match={selectedMatch}
        resumeId={activeResume?.id}
        open={modalOpen}
        onOpenChange={setModalOpen}
        onStartCoaching={onStartCoaching}
      />
    </div>
  )
}

export default MatchDashboard
