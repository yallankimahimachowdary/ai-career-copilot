import React from "react"

export function PageContainer({ title, subtitle, badge, action, children }) {
  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in-50 duration-200">
      {/* Header section */}
      {(title || subtitle || action) && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--color-border)]">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-text-primary)]">
                {title}
              </h1>
              {badge && (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[var(--color-surface-secondary)] text-[var(--color-accent-text)] border border-[var(--color-border)]">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-sm text-[var(--color-text-secondary)]">{subtitle}</p>
            )}
          </div>
          {action && <div className="flex items-center gap-3">{action}</div>}
        </div>
      )}

      {/* Main content */}
      <div>{children}</div>
    </div>
  )
}

export default PageContainer
