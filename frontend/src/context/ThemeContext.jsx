import React, { createContext, useContext, useState, useEffect, useCallback } from "react"
import { flushSync } from "react-dom"

const ThemeContext = createContext({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
})

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === "undefined") return "light"
    try {
      const saved = localStorage.getItem("theme")
      if (saved === "light" || saved === "dark") return saved
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark"
      }
    } catch {
      // ignore storage access errors
    }
    return "light"
  })

  // Sync data-theme attribute on mount / state change
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme)
    }
  }, [theme])

  // Listen to OS-level theme changes when no explicit choice has been stored
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handleChange = (e) => {
      try {
        const saved = localStorage.getItem("theme")
        // Follow OS theme changes only while no valid "theme" value is saved
        if (saved !== "light" && saved !== "dark") {
          const sysTheme = e.matches ? "dark" : "light"
          setTheme(sysTheme)
        }
      } catch {
        // ignore
      }
    }

    mediaQuery.addEventListener?.("change", handleChange)
    return () => mediaQuery.removeEventListener?.("change", handleChange)
  }, [])

  const setTheme = useCallback((newTheme) => {
    if (newTheme !== "light" && newTheme !== "dark") return
    try {
      localStorage.setItem("theme", newTheme)
    } catch {
      // ignore storage errors
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // If reduced motion is requested or running outside browser, apply instantly with no transition
    if (typeof document === "undefined" || prefersReducedMotion) {
      setThemeState(newTheme)
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme", newTheme)
      }
      return
    }

    // Use view transition if supported
    if (typeof document.startViewTransition === "function") {
      document.startViewTransition(() => {
        flushSync(() => {
          setThemeState(newTheme)
        })
        document.documentElement.setAttribute("data-theme", newTheme)
      })
    } else {
      // Fallback: temporary theme-switching class for 350ms
      const root = document.documentElement
      root.classList.add("theme-switching")
      setThemeState(newTheme)
      root.setAttribute("data-theme", newTheme)
      window.setTimeout(() => {
        root.classList.remove("theme-switching")
      }, 350)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
  }, [theme, setTheme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

export default ThemeContext
