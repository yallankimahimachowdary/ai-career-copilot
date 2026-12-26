import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

export function Dialog({
  open,
  onOpenChange,
  children,
  className = "max-w-4xl",
  id,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
}) {
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && open) {
        onOpenChange?.(false)
      }
    }
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = "unset"
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[var(--color-navy)]/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={() => onOpenChange?.(false)}
      />
      {/* Content Container */}
      <div
        id={id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={ariaLabelledby}
        aria-describedby={ariaDescribedby}
        className={cn(
          "relative z-50 w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-raised)] transition-all animate-in zoom-in-95 duration-200 text-[var(--color-text-primary)]",
          className
        )}
      >
        <button
          type="button"
          onClick={() => onOpenChange?.(false)}
          aria-label="Close dialog"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)]"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  )
}

export function DialogHeader({ className, children }) {
  return <div className={cn("flex flex-col space-y-1.5 pb-4 border-b border-[var(--color-border)]", className)}>{children}</div>
}

export function DialogTitle({ className, children, id }) {
  return <h2 id={id} className={cn("text-xl font-bold tracking-tight text-[var(--color-text-primary)]", className)}>{children}</h2>
}

export function DialogDescription({ className, children, id }) {
  return <p id={id} className={cn("text-sm text-[var(--color-text-secondary)]", className)}>{children}</p>
}
