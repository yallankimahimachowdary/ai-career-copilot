import * as React from "react"
import { cn } from "@/lib/utils"

export function Badge({ className, variant = "default", children, ...props }) {
  const variants = {
    default: "bg-[color-mix(in_srgb,var(--color-accent)_35%,transparent)] dark:bg-[color-mix(in_srgb,var(--color-accent)_18%,transparent)] text-[var(--color-text-primary)] border-[var(--color-border)]",
    primary: "bg-[color-mix(in_srgb,var(--color-accent)_35%,transparent)] dark:bg-[color-mix(in_srgb,var(--color-accent)_18%,transparent)] text-[var(--color-text-primary)] border-[var(--color-border)]",
    selected: "bg-[color-mix(in_srgb,var(--color-accent)_35%,transparent)] dark:bg-[color-mix(in_srgb,var(--color-accent)_18%,transparent)] text-[var(--color-text-primary)] border-[var(--color-border)]",
    burgundy: "bg-[var(--color-primary)] text-[var(--color-text-inverse)] border-[var(--color-primary)]",
    lavender: "bg-[color-mix(in_srgb,var(--color-accent)_35%,transparent)] dark:bg-[color-mix(in_srgb,var(--color-accent)_18%,transparent)] text-[var(--color-text-primary)] border-[var(--color-border)]",
    success: "bg-[var(--color-surface-secondary)] text-[var(--color-success)] border-[var(--color-border)]",
    warning: "bg-[var(--color-surface-secondary)] text-[var(--color-warning)] border-[var(--color-border)]",
    danger: "bg-[var(--color-surface-secondary)] text-[var(--color-error)] border-[var(--color-border)]",
    purple: "bg-[color-mix(in_srgb,var(--color-accent)_35%,transparent)] dark:bg-[color-mix(in_srgb,var(--color-accent)_18%,transparent)] text-[var(--color-text-primary)] border-[var(--color-border)]",
    outline: "border border-[var(--color-border)] text-[var(--color-text-primary)] bg-[var(--color-surface)]",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors tracking-wide",
        variants[variant] || variants.default,
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
