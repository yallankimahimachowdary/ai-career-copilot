import React from "react"
import { FileText, Trash2, Calendar, Check } from "lucide-react"
import { formatDate, formatTitleCase } from "@/lib/utils"

export function ResumeList({ resumes = [], activeResumeId, onSelect, onDelete }) {
  if (!resumes || resumes.length === 0) {
    return (
      <div className="p-6 text-center border border-dashed border-[var(--color-border)] rounded-xl bg-[var(--color-surface)]">
        <p className="text-xs text-[var(--color-text-secondary)]">No resumes uploaded yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
      {resumes.map((resume) => {
        const isActive = activeResumeId === resume.id
        return (
          <div
            key={resume.id}
            onClick={() => onSelect(resume)}
            className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-150 cursor-pointer ${
              isActive
                ? "bg-[var(--color-surface-secondary)] border-[var(--color-primary)] shadow-xs"
                : "bg-[var(--color-surface)] border-[var(--color-border)] hover:bg-[var(--color-surface-secondary)]/50"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`p-2 rounded-lg shrink-0 ${
                  isActive ? "bg-[var(--color-primary)] text-[var(--color-text-inverse)]" : "bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-text-inverse)]"
                }`}
              >
                <FileText className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--color-text-primary)] truncate">
                    {resume.candidate_name ? formatTitleCase(resume.candidate_name) : resume.filename}
                  </span>
                  {isActive && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-[var(--color-success)] bg-[var(--color-surface)] px-1.5 py-0.5 rounded-full border border-[var(--color-border)]">
                      <Check className="h-2.5 w-2.5" /> Active
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[var(--color-text-secondary)] mt-0.5">
                  <span className="flex items-center gap-1 truncate">
                    <Calendar className="h-3 w-3 text-[var(--color-text-muted)]" />
                    {formatDate(resume.created_at)}
                  </span>
                  <span>•</span>
                  <span className="text-[var(--color-text-primary)] font-mono font-medium">
                    {resume.skills_count || resume.parsed_data?.skills?.length || 0} skills
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {onDelete && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    if (confirm(`Delete resume ${resume.candidate_name || resume.filename}?`)) {
                      onDelete(resume.id)
                    }
                  }}
                  className="p-1.5 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-error)] hover:bg-[var(--color-surface-secondary)] transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                  title="Delete resume"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ResumeList
