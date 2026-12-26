import { useState, useCallback } from "react"

const STORAGE_KEY = "sidebar-collapsed"

function getInitialCollapsed() {
  if (typeof window === "undefined") return false
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === "true"
  } catch {
    return false
  }
}

export function useSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(getInitialCollapsed)

  const toggleCollapsed = useCallback(() => {
    setIsCollapsed((prev) => {
      const next = !prev
      try {
        localStorage.setItem(STORAGE_KEY, String(next))
      } catch {
        // ignore localStorage write errors
      }
      return next
    })
  }, [])

  return { isCollapsed, toggleCollapsed }
}

export default useSidebar
