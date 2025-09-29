"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type FontType = 'sans-serif' | 'serif' | 'monospace'

interface FontContextType {
  selectedFont: FontType
  setSelectedFont: (font: FontType) => void
}

const FontContext = createContext<FontContextType | undefined>(undefined)

export function FontProvider({ children }: { children: ReactNode }) {
  const [selectedFont, setSelectedFontState] = useState<FontType>('sans-serif')

  // Load font preference from localStorage on mount
  useEffect(() => {
    const savedFont = localStorage.getItem('selectedFont') as FontType
    if (savedFont && ['sans-serif', 'serif', 'monospace'].includes(savedFont)) {
      setSelectedFontState(savedFont)
      // Apply the saved font immediately
      document.body.className = document.body.className
        .replace(/font-\w+/g, '')
        .trim()
      
      switch (savedFont) {
        case 'serif':
          document.body.classList.add('font-serif')
          break
        case 'monospace':
          document.body.classList.add('font-mono')
          break
        default:
          document.body.classList.add('font-sans')
          break
      }
    } else {
      // Set default font
      document.body.classList.add('font-sans')
    }
  }, [])

  const setSelectedFont = (font: FontType) => {
    setSelectedFontState(font)
    localStorage.setItem('selectedFont', font)
    
    // Update the body's font class
    document.body.className = document.body.className
      .replace(/font-\w+/g, '')
      .trim()
    
    // Add the new font class
    switch (font) {
      case 'serif':
        document.body.classList.add('font-serif')
        break
      case 'monospace':
        document.body.classList.add('font-mono')
        break
      default:
        document.body.classList.add('font-sans')
        break
    }
  }

  return (
    <FontContext.Provider value={{ selectedFont, setSelectedFont }}>
      {children}
    </FontContext.Provider>
  )
}

export function useFont() {
  const context = useContext(FontContext)
  if (context === undefined) {
    throw new Error('useFont must be used within a FontProvider')
  }
  return context
}
