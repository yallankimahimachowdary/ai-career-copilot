import React, { useState, useId } from "react"
import { ChevronDown } from "lucide-react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"

export function CollapsibleSection({
  title,
  count,
  icon: Icon,
  defaultOpen = true,
  children,
  className = "",
  contentClassName = "space-y-4 pt-4",
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const contentId = useId()

  return (
    <Card className={`border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] ${className}`}>
      <CardHeader className="p-0">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls={contentId}
          className="w-full flex items-center justify-between p-4 sm:p-5 text-left border-b border-[var(--color-border)] hover:bg-[var(--color-surface-secondary)]/50 transition-colors cursor-pointer rounded-t-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)] focus-visible:ring-inset"
        >
          <div className="flex items-center gap-2 min-w-0">
            {Icon && <Icon className="h-4 w-4 text-[var(--color-primary)] shrink-0" />}
            <span className="text-base font-semibold text-[var(--color-text-primary)] truncate">
              {title}
            </span>
            {count !== undefined && (
              <span className="text-xs font-mono font-medium text-[var(--color-text-secondary)] bg-[var(--color-surface-secondary)] border border-[var(--color-border)] px-2 py-0.5 rounded-full shrink-0">
                {count}
              </span>
            )}
          </div>
          <ChevronDown
            className={`h-4 w-4 text-[var(--color-text-muted)] transition-transform duration-200 ease-in-out motion-reduce:transition-none shrink-0 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </CardHeader>

      <div
        id={contentId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-200 ease-in-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <CardContent className={contentClassName}>
            {children}
          </CardContent>
        </div>
      </div>
    </Card>
  )
}

export default CollapsibleSection
