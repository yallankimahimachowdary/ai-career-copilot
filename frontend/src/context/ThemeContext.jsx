import React, { createContext, useContext, useState, useEffect, useCallback } from "react"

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

  const applyTheme = useCallback((newTheme, withTransition = false) => {
    if (typeof document === "undefined") return
    const root = document.documentElement

    if (withTransition) {
      root.classList.add("theme-transitioning")
    }

    root.setAttribute("data-theme", newTheme)

    if (withTransition) {
      window.setTimeout(() => {
        root.classList.remove("theme-transitioning")
      }, 160)
    }
  }, [])

  useEffect(() => {
    applyTheme(theme, false)
  }, [theme, applyTheme])

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handleChange = (e) => {
      try {
        const saved = localStorage.getItem("theme")
        // Follow OS theme changes only while no valid "theme" value is saved
        if (saved !== "light" && saved !== "dark") {
          const sysTheme = e.matches ? "dark" : "light"
          setThemeState(sysTheme)
        }
      } catch {
        // ignore
      }
    }

    mediaQuery.addEventListener?.("change", handleChange)
    return () => mediaQuery.removeEventListener?.("change", handleChange)
  }, [])

  const setTheme = useCallback(
    (newTheme) => {
      if (newTheme !== "light" && newTheme !== "dark") return
      try {
        localStorage.setItem("theme", newTheme)
      } catch {
        // ignore storage errors
      }
      setThemeState(newTheme)
      applyTheme(newTheme, true)
    },
    [applyTheme]
  )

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
