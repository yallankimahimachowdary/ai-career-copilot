import React from "react"
import { NavLink } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"
import {
  FileText,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Bot,
  LayoutDashboard,
  ChevronRight,
  LogOut,
  User,
  PanelLeftClose,
} from "lucide-react"

const NAV_ITEMS = [
  {
    to: "/dashboard",
    label: "Command Dashboard",
    icon: LayoutDashboard,
    badge: "Central Hub",
    description: "Student overview & active pipelines",
    agentColor: "var(--color-primary)",
  },
  {
    to: "/resume",
    label: "Resume & Profile",
    icon: FileText,
    badge: "Parser Agent",
    description: "Upload & structured entity extraction",
    agentColor: "var(--agent-parser)",
  },
  {
    to: "/matches",
    label: "Job Matches & XAI",
    icon: Briefcase,
    badge: "Matcher Agent",
    description: "XGBoost + SHAP feature attribution",
    agentColor: "var(--agent-matcher)",
  },
  {
    to: "/coach",
    label: "Interview Coach",
    icon: GraduationCap,
    badge: "Coach Agent",
    description: "Skill gaps, QA bank & mock rubric",
    agentColor: "var(--agent-coach)",
  },
  {
    to: "/market",
    label: "Market Insights",
    icon: TrendingUp,
    badge: "Market Agent",
    description: "Salaries, demand & freshness",
    agentColor: "var(--agent-market)",
  },
]

export function Sidebar({
  isConnected = true,
  isOpen = false,
  onClose,
  isCollapsed = false,
  onToggleCollapse,
}) {
  const { user, logout } = useAuth()

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to sign out?")) {
      logout()
    }
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-[var(--color-navy)]/40 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      <aside
        id="app-sidebar"
        aria-label="Application sidebar"
        inert={isCollapsed}
        className={`fixed lg:static top-0 left-0 z-50 h-screen border-r border-[var(--color-border)] bg-[var(--color-surface)] shrink-0 shadow-[var(--shadow-card)] transition-[width,opacity] duration-200 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${
          isCollapsed
            ? "lg:w-0 lg:border-r-0 lg:overflow-hidden lg:opacity-0 lg:invisible pointer-events-none"
            : "w-[280px] lg:w-[280px] lg:opacity-100 lg:visible"
        }`}
      >
        <div className="w-[280px] h-full flex flex-col justify-between overflow-hidden">
          {/* Top content wrapper: Brand Header + Scrollable Nav links */}
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            {/* Brand Header */}
            <div className="p-4 sm:p-5 border-b border-[var(--color-border)] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-[var(--color-primary)] p-2 shadow-xs flex items-center justify-center shrink-0">
                  <Bot className="h-5 w-5 text-[var(--color-text-inverse)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-bold text-[var(--color-text-primary)] tracking-tight text-base truncate block">
                    AI Career Copilot
                  </span>
                  <p className="text-xs text-[var(--color-text-secondary)] truncate">
                    Explainable Multi-Agent System
                  </p>
                </div>
              </div>

              {onToggleCollapse && (
                <button
                  type="button"
                  onClick={onToggleCollapse}
                  aria-label="Collapse sidebar"
                  aria-expanded={!isCollapsed}
                  aria-controls="app-sidebar"
                  className="hidden lg:flex p-1.5 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)]"
                >
                  <PanelLeftClose className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Navigation links */}
            <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
              <div className="px-3 py-1.5 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Student Navigation
              </div>

              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => onClose && onClose()}
                    className={({ isActive }) =>
                      `group relative flex items-start gap-3 rounded-xl p-2.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)] ${
                        isActive
                          ? "bg-[color-mix(in_srgb,var(--color-accent)_35%,transparent)] dark:bg-[color-mix(in_srgb,var(--color-accent)_18%,transparent)] border-l-4 border-l-[var(--color-primary)] border-y border-r border-[var(--color-border)] text-[var(--color-text-primary)] shadow-xs font-semibold"
                          : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-secondary)] border border-transparent"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div
                          className={`p-2 rounded-lg mt-0.5 transition-colors shrink-0 ${
                            isActive
                              ? "bg-[var(--color-primary)] text-[var(--color-text-inverse)] shadow-xs"
                              : "bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-text-inverse)]"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-sm leading-snug">{item.label}</span>
                            <ChevronRight
                              className={`h-3.5 w-3.5 transition-transform ${
                                isActive
                                  ? "text-[var(--color-primary)] translate-x-0.5"
                                  : "text-[var(--color-text-muted)] group-hover:text-[var(--color-link)]"
                              }`}
                            />
                          </div>
                          <span className="text-xs text-[var(--color-text-secondary)] block mt-0.5 leading-tight line-clamp-2">
                            {item.description}
                          </span>
                          <span className="inline-block text-[10px] font-mono font-medium text-[var(--color-text-primary)] bg-[var(--color-surface)] border border-[var(--color-border)] px-1.5 py-0.5 rounded-md mt-1">
                            {item.badge}
                          </span>
                        </div>
                      </>
                    )}
                  </NavLink>
                )
              })}
            </nav>
          </div>

          {/* Footer Area: User details + System status + Logout */}
          <div className="p-3 border-t border-[var(--color-border)] space-y-2 shrink-0 bg-[var(--color-surface)]">
            {user && (
              <div className="flex items-center justify-between p-2 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)]">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="h-7 w-7 rounded-full bg-[var(--color-surface)] text-[var(--color-text-primary)] flex items-center justify-center shrink-0 border border-[var(--color-border)]">
                    <User className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--color-text-primary)] truncate capitalize">
                      {user.full_name || user.email}
                    </p>
                    <p className="text-[10px] text-[var(--color-text-muted)] truncate">{user.email}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign Out"
                  aria-label="Sign Out"
                  className="p-1.5 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-error)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)]"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* System status pill */}
            <div className="rounded-xl bg-[var(--color-surface)] p-2.5 border border-[var(--color-border)] text-xs space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full shrink-0 ${
                      isConnected ? "bg-[var(--color-success)] animate-pulse" : "bg-[var(--color-warning)]"
                    }`}
                  />
                  <span className="text-[var(--color-text-primary)] font-medium text-xs">FastAPI Backend</span>
                </div>
                <span className="text-[10px] font-mono text-[var(--color-text-muted)]">v0.1.0</span>
              </div>
              <div className="text-[10px] text-[var(--color-text-secondary)] leading-tight">
                XGBoost + pgvector + TreeSHAP + Ollama
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
