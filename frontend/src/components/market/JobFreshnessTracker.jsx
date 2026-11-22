import React, { useState, useEffect } from "react"
import {
  Clock,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Loader2,
  ShieldCheck,
  Database,
  Calendar,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { jobApi } from "@/api/jobApi"

export function JobFreshnessTracker() {
  const [statusData, setStatusData] = useState(null)
  const [isLoadingStatus, setIsLoadingStatus] = useState(true)
  const [isTriggering, setIsTriggering] = useState(false)
  const [actionMessage, setActionMessage] = useState(null)
  const [actionError, setActionError] = useState(null)

  const loadStatus = async () => {
    setIsLoadingStatus(true)
    try {
      const data = await jobApi.getRefreshStatus()
      setStatusData(data)
    } catch (err) {
      console.warn("Could not load job freshness status:", err.message)
    } finally {
      setIsLoadingStatus(false)
    }
  }

  useEffect(() => {
    loadStatus()
  }, [])

  const handleTriggerRefresh = async () => {
    setIsTriggering(true)
    setActionMessage(null)
    setActionError(null)
    try {
      const response = await jobApi.triggerRefresh({
        evaluate_freshness: true,
      })
      setActionMessage(
        `Job refresh initiated successfully (Run ID: ${response.run_id?.slice(0, 8)}...). Status: ${response.status}.`
      )
      // Reload status
      await loadStatus()
    } catch (err) {
      setActionError(`Job refresh failed: ${err.message}`)
    } finally {
      setIsTriggering(false)
    }
  }

  const lastRun = statusData?.last_run
  const freshnessSummary = lastRun?.freshness_summary || {}
  const isRunning = Boolean(statusData?.is_running || isTriggering)

  return (
    <Card className="border-[var(--color-border)] bg-[var(--color-surface)] shadow-xs">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <CardTitle className="text-base flex items-center gap-2 text-[var(--color-text-primary)]">
            <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" />
            Job Market Data Freshness & Ingestion Health
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={loadStatus}
              disabled={isLoadingStatus || isRunning}
              className="text-xs h-8 border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
              <RefreshCw className={`h-3 w-3 mr-1.5 ${isLoadingStatus ? "animate-spin" : ""}`} />
              Check Status
            </Button>
            <Button
              size="sm"
              onClick={handleTriggerRefresh}
              disabled={isRunning}
              className="text-xs h-8 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)]"
            >
              {isRunning ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin mr-1.5" />
                  Refreshing...
                </>
              ) : (
                <>
                  <Database className="h-3 w-3 mr-1.5" />
                  Trigger Ingestion Refresh
                </>
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {actionMessage && (
          <div className="p-3 rounded-xl bg-[var(--color-success)]/10 border border-[var(--color-success)]/30 text-xs text-[var(--color-success)] flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[var(--color-success)] shrink-0" />
            <span>{actionMessage}</span>
          </div>
        )}

        {actionError && (
          <div className="p-3 rounded-xl bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/30 text-xs text-[var(--color-danger)] flex items-center gap-2">
            <XCircle className="h-4 w-4 text-[var(--color-danger)] shrink-0" />
            <span>{actionError}</span>
          </div>
        )}

        {/* Live Status Summary Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-[var(--color-success)]/10 border border-[var(--color-success)]/30 space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-success)]">
              Fresh Postings
            </span>
            <div className="text-lg font-bold text-[var(--color-success)] font-mono">
              {freshnessSummary.fresh_count !== undefined
                ? freshnessSummary.fresh_count.toLocaleString()
                : "Active"}
            </div>
            <p className="text-[10px] text-[var(--color-success)]">Verified active & recently seen</p>
          </div>

          <div className="p-3 rounded-xl bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30 space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-warning)]">
              Stale Postings
            </span>
            <div className="text-lg font-bold text-[var(--color-warning)] font-mono">
              {freshnessSummary.stale_count !== undefined
                ? freshnessSummary.stale_count.toLocaleString()
                : "0"}
            </div>
            <p className="text-[10px] text-[var(--color-warning)]">&gt; 30 days without refresh</p>
          </div>

          <div className="p-3 rounded-xl bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/30 space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-danger)]">
              Expired Postings
            </span>
            <div className="text-lg font-bold text-[var(--color-danger)] font-mono">
              {freshnessSummary.expired_count !== undefined
                ? freshnessSummary.expired_count.toLocaleString()
                : "0"}
            </div>
            <p className="text-[10px] text-[var(--color-danger)]">Excluded from recommendations</p>
          </div>

          <div className="p-3 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
              Ingestion State
            </span>
            <div className="text-lg font-bold text-[var(--color-text-primary)] font-mono">
              {statusData?.is_running ? "Running" : "Idle"}
            </div>
            <p className="text-[10px] text-[var(--color-text-secondary)]">Scheduler ready</p>
          </div>
        </div>

        {/* Detailed Run Information */}
        {lastRun && (
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-3.5 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                <span className="font-semibold text-[var(--color-text-primary)]">Last Completed Ingestion Cycle:</span>
                <span className="font-mono text-[var(--color-text-secondary)]">
                  {lastRun.finished_at
                    ? new Date(lastRun.finished_at).toLocaleString()
                    : "Recently"}
                </span>
              </div>
              <Badge
                variant="outline"
                className={
                  lastRun.status === "completed"
                    ? "bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/30"
                    : lastRun.status === "failed"
                    ? "bg-[var(--color-danger)]/10 text-[var(--color-danger)] border-[var(--color-danger)]/30"
                    : "bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/30"
                }
              >
                {lastRun.status?.toUpperCase() || "RECORDED"}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-1 text-[var(--color-text-secondary)] text-[11px] pt-1">
              {lastRun.duration_seconds !== null && (
                <span>Duration: {lastRun.duration_seconds?.toFixed(2)}s</span>
              )}
              {lastRun.sources && Array.isArray(lastRun.sources) && (
                <span>Sources: {lastRun.sources.join(", ")}</span>
              )}
              {lastRun.run_id && <span>Run ID: {lastRun.run_id.slice(0, 8)}...</span>}
            </div>

            {lastRun.error_message && (
              <div className="p-2 rounded bg-[var(--color-danger)]/10 text-[var(--color-danger)] text-[11px] border border-[var(--color-danger)]/30">
                <strong>Ingestion Error ({lastRun.error_category}):</strong> {lastRun.error_message}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default JobFreshnessTracker
