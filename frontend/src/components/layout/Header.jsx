import React from "react"
import { ExternalLink, Sparkles, User, RefreshCw, Menu, LogOut, PanelLeftOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/common/ThemeToggle"
import { formatTitleCase } from "@/lib/utils"
import { useAuth } from "@/context/AuthContext"

export function Header({
  activeResume,
  onSelectDemoResume,
  isConnected,
  onRefresh,
  onToggleSidebar,
  isCollapsed = false,
  onToggleCollapse,
}) {
  const { user, logout } = useAuth()

  const displayName = activeResume?.candidate_name
    ? formatTitleCase(activeResume.candidate_name)
    : activeResume?.filename || (user?.full_name ? formatTitleCase(user.full_name) : "Candidate")

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out of your session?")) {
      logout()
    }
  }

  return (
    <header className="h-16 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-3 min-w-0">
        {isCollapsed && onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            aria-expanded={false}
            aria-controls="app-sidebar"
            className="hidden lg:flex p-2 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)]"
          >
            <PanelLeftOpen className="h-5 w-5" />
          </button>
        )}

        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)]"
            aria-label="Open Navigation Menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <div className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)] animate-ping" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            System Live
          </span>
        </div>

        {activeResume ? (
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs min-w-0">
            <User className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0" />
            <span className="text-[var(--color-text-muted)] hidden md:inline">Profile:</span>
            <span className="text-[var(--color-text-primary)] font-semibold truncate max-w-[120px] sm:max-w-xs">{displayName}</span>
            {activeResume.isDemo && (
              <span className="text-[10px] bg-[var(--color-surface)] text-[var(--color-warning)] border border-[var(--color-border)] px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider shrink-0">
                Demo
              </span>
            )}
            <span className="text-[10px] text-[var(--color-accent-text)] bg-[var(--color-surface)] border border-[var(--color-border)] px-1.5 py-0.5 rounded font-mono font-medium shrink-0">
              {activeResume.skills_count || activeResume.parsed_data?.skills?.length || 0} skills
            </span>
          </div>
        ) : (
          <div className="text-xs text-[var(--color-text-muted)] italic truncate">No resume selected (upload one or use demo)</div>
        )}
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <Button
          variant="secondary"
          size="sm"
          onClick={onSelectDemoResume}
          className="text-xs border-[var(--color-border)] text-[var(--color-link)] hover:bg-[var(--color-surface-secondary)] hidden sm:inline-flex"
        >
          <Sparkles className="h-3.5 w-3.5 text-[var(--color-primary)] mr-1" />
          Demo Profile
        </Button>

        {onRefresh && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onRefresh}
            title="Refresh active view"
            aria-label="Refresh active view"
            className="h-8 w-8 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-secondary)]"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        )}

        <a
          href="http://127.0.0.1:8000/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors px-2 py-1 rounded-md hover:bg-[var(--color-surface-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)]"
        >
          <span className="hidden md:inline">API Docs</span>
          <ExternalLink className="h-3 w-3" />
        </a>

        {/* Theme Toggle in Top Nav Action Group */}
        <ThemeToggle />

        {user && (
          <button
            onClick={handleLogout}
            title="Log out"
            aria-label="Log out"
            className="p-1.5 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] hover:text-[var(--color-error)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)]"
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}
      </div>
    </header>
  )
}

export default Header
