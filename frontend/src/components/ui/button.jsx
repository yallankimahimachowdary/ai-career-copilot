import * as React from "react"
import { cn } from "@/lib/utils"

export const Button = React.forwardRef(
  ({ className, variant = "primary", size = "default", disabled, children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-link)] focus:ring-offset-[var(--color-background)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"

    const variants = {
      primary:
        "bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-[var(--color-text-inverse)] shadow-xs active:scale-[0.98]",
      secondary:
        "bg-[color-mix(in_srgb,var(--color-accent)_35%,transparent)] dark:bg-[color-mix(in_srgb,var(--color-accent)_18%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-accent)_45%,transparent)] dark:hover:bg-[color-mix(in_srgb,var(--color-accent)_25%,transparent)] text-[var(--color-on-accent)] dark:text-[var(--color-accent-text)] border border-[var(--color-border)] active:scale-[0.98]",
      outline:
        "border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)]",
      ghost:
        "hover:bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
      danger:
        "bg-[var(--color-error)] hover:opacity-90 text-[var(--color-text-inverse)] shadow-xs active:scale-[0.98]",
      gradient:
        "bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)] shadow-xs active:scale-[0.98]",
    }

    const sizes = {
      sm: "text-xs px-2.5 py-1.5 gap-1.5",
      default: "text-sm px-4 py-2 gap-2",
      lg: "text-base px-6 py-3 gap-2.5",
      icon: "h-9 w-9 p-0",
    }

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(baseStyles, variants[variant] || variants.primary, sizes[size] || sizes.default, className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = "Button"
