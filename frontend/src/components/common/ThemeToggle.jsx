import React, { useRef } from "react"
import { Sun, Moon } from "lucide-react"
import { useTheme } from "@/context/ThemeContext"

export function ThemeToggle({ className = "" }) {
  const { theme, setTheme } = useTheme()
  const lightRef = useRef(null)
  const darkRef = useRef(null)

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault()
      setTheme("dark")
      darkRef.current?.focus()
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault()
      setTheme("light")
      lightRef.current?.focus()
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label="Color theme selector"
      onKeyDown={handleKeyDown}
      className={`inline-flex items-center p-0.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-secondary)] h-8 sm:h-9 ${className}`}
    >
      <button
        ref={lightRef}
        type="button"
        role="radio"
        aria-checked={theme === "light"}
        tabIndex={theme === "light" ? 0 : -1}
        aria-label="Light mode"
        title="Light mode"
        onClick={() => setTheme("light")}
        className={`flex items-center justify-center h-7 w-7 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)] ${
          theme === "light"
            ? "bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-xs font-semibold"
            : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        }`}
      >
        <Sun className="h-3.5 w-3.5" />
      </button>

      <button
        ref={darkRef}
        type="button"
        role="radio"
        aria-checked={theme === "dark"}
        tabIndex={theme === "dark" ? 0 : -1}
        aria-label="Dark mode"
        title="Dark mode"
        onClick={() => setTheme("dark")}
        className={`flex items-center justify-center h-7 w-7 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)] ${
          theme === "dark"
            ? "bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-xs font-semibold"
            : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        }`}
      >
        <Moon className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

export default ThemeToggle
