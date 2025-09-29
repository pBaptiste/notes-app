"use client"

import { useState, useEffect } from 'react'
import { useFont } from '@/contexts/FontContext'
import sansSerif from '../app/assets/images/icon-font-sans-serif.svg'
import serif from '../app/assets/images/icon-font-serif.svg'
import monospace from '../app/assets/images/icon-font-monospace.svg'
import Image from 'next/image'

export default function FontTheme() {
  const { selectedFont, setSelectedFont } = useFont()
  const [localSelectedFont, setLocalSelectedFont] = useState(selectedFont)

  // Sync local state with context when it changes
  useEffect(() => {
    setLocalSelectedFont(selectedFont)
  }, [selectedFont])

  const handleApplyChanges = () => {
    setSelectedFont(localSelectedFont as 'sans-serif' | 'serif' | 'monospace')
  }

  const fonts = [
    {
      id: 'sans-serif',
      label: 'Sans-Serif',
      description: 'Clean and modern, easy to read.'
    },
    {
      id: 'serif',
      label: 'Serif',
      description: 'Classic and elegant for a timeless feel.'
    },
    {
      id: 'monospace',
      label: 'Monospace',
      description: 'Code-like, great for a technical vibe.'
    }
  ]

  const getFontFamily = (fontId: string) => {
    switch (fontId) {
      case 'serif':
        return 'font-serif'
      case 'monospace':
        return 'font-mono'
      default:
        return 'font-sans'
    }
  }

  const getFontIcon = (fontId: string) => {
    switch (fontId) {
      case 'serif':
        return serif
      case 'monospace':
        return monospace
      default:
        return sansSerif
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-preset-3 text-neutral-950 dark:text-white mb-1">Font Theme</h1>
        <p className="text-preset-5 text-neutral-700 dark:text-neutral-300">Choose your font theme:</p>
      </div>

      <div className="space-y-4 mb-8">
        {fonts.map((font) => (
          <label
            key={font.id}
             className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-700 rounded-[.5rem] hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-neutral-950 dark:focus-within:ring-neutral-300
     focus-within:ring-offset-2 focus-within:ring-offset-white dark:focus-within:ring-offset-neutral-800"
          >
            <div className='w-10 h-10 border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-700 rounded-[.75rem] flex items-center justify-center flex-shrink-0'>
              <Image src={getFontIcon(font.id)} alt="font icon" className='w-6 h-6 dark:invert'/>
            </div>
            <div className="flex-1">
              <div className="text-preset-4 text-neutral-950 dark:text-white">
                {font.label}
              </div>
              <div className="text-preset-6 text-neutral-600 dark:text-neutral-300 mt-1.5">
                {font.description}
              </div>
            </div>
            <input
              type="radio"
              name="font-theme"
              value={font.id}
              checked={localSelectedFont === font.id}
              onChange={(e) => setLocalSelectedFont(e.target.value as 'sans-serif' | 'serif' | 'monospace')}
              className="w-4 h-4 focus:outline-none focus:ring-0"
            />
          </label>
        ))}
      </div>

      <button
        onClick={handleApplyChanges}
        className="px-6 py-3 bg-blue-500 text-white text-preset-4 rounded-[.5rem] hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
      >
        Apply Changes
      </button>
    </div>
  )
}
