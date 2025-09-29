"use client"

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'

type ThemeType = 'light' | 'dark' | 'system'

interface ThemeContextType {
  selectedTheme: ThemeType
  setSelectedTheme: (theme: ThemeType) => void
  currentTheme: 'light' | 'dark' // The actual theme being applied
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [selectedTheme, setSelectedThemeState] = useState<ThemeType>('light')
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('light')
  const [isInitialized, setIsInitialized] = useState(false)

  // Load theme preference from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('selectedTheme') as ThemeType
    if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
      setSelectedThemeState(savedTheme)
      applyTheme(savedTheme)
    } else {
      applyTheme('light')
    }
    setIsInitialized(true)
  }, [])

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    const handleSystemThemeChange = () => {
      if (selectedTheme === 'system') {
        const systemTheme = mediaQuery.matches ? 'dark' : 'light'
        setCurrentTheme(systemTheme)
        applyThemeToDocument(systemTheme)
      }
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange)
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange)
  }, [selectedTheme])

  const applyThemeToDocument = (theme: 'light' | 'dark') => {
    console.log('Applying theme to document:', theme)
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const applyTheme = useCallback((theme: ThemeType) => {
    let actualTheme: 'light' | 'dark'
    
    if (theme === 'system') {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      actualTheme = systemPrefersDark ? 'dark' : 'light'
    } else {
      actualTheme = theme
    }
    
    setCurrentTheme(actualTheme)
    applyThemeToDocument(actualTheme)
  }, [])

  const setSelectedTheme = useCallback((theme: ThemeType) => {
    console.log('Setting theme to:', theme)
    setSelectedThemeState(theme)
    localStorage.setItem('selectedTheme', theme)
    applyTheme(theme)
  }, [applyTheme])

  return (
    <ThemeContext.Provider value={{ selectedTheme, setSelectedTheme, currentTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
