"use client"

import { useState, useEffect } from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import sun from '../app/assets/images/icon-sun.svg'
import moon from '../app/assets/images/icon-moon.svg'
import system from '../app/assets/images/icon-system-theme.svg'
import Image from 'next/image'

export default function ColorTheme() {
  const { selectedTheme, setSelectedTheme } = useTheme()
  const [localSelectedTheme, setLocalSelectedTheme] = useState(selectedTheme)

  // Sync local state with context when it changes
  useEffect(() => {
    console.log('SelectedTheme changed in context:', selectedTheme)
    setLocalSelectedTheme(selectedTheme)
  }, [selectedTheme])

  // Debug current states
  console.log('Current selectedTheme:', selectedTheme, 'localSelectedTheme:', localSelectedTheme)

  const handleApplyChanges = () => {
    console.log('Apply Changes clicked, setting theme to:', localSelectedTheme)
    setSelectedTheme(localSelectedTheme as 'light' | 'dark' | 'system')
  }

  const getThemeIcon = (theme: string) => {
    switch (theme) {
      case 'light':
        return sun
      case 'dark':
        return moon
      case 'system':
        return system
    }
  }

  const themes = [
    {
      id: 'light',
      label: 'Light Mode',
      description: 'Pick a clean and classic light theme'
    },
    {
      id: 'dark',
      label: 'Dark Mode',
      description: 'Select a sleek and modern dark theme'
    },
    {
      id: 'system',
      label: 'System',
      description: 'Adapts to your device’s theme'
    }
  ]

  return (
    <div className="max-w-[33rem]">
      <div className="mb-8">
        <h1 className="text-preset-3 text-neutral-950 dark:text-white mb-1">Color Theme</h1>
        <p className="text-preset-5 text-neutral-700 dark:text-neutral-300">Choose your color theme:</p>
      </div>

      <div className="space-y-4 mb-8">
        {themes.map((theme) => (
          <label
            key={theme.id}
            className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-800 rounded-[.5rem] hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-neutral-950 dark:focus-within:ring-neutral-300
    focus-within:ring-offset-2 focus-within:ring-offset-white dark:focus-within:ring-offset-neutral-800"
          >
            <div className='w-10 h-10 border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-700 rounded-[.75rem] flex items-center justify-center flex-shrink-0'>
              <Image src={getThemeIcon(theme.id)} alt="theme icon" className='w-6 h-6 dark:invert'/>
            </div>
            <div className="flex-1">
              <div className="text-preset-4 text-neutral-950 dark:text-neutral-100">
                {theme.label}
              </div>
              <div className="text-preset-6 text-neutral-700 dark:text-neutral-300 mt-1.5">
                {theme.description}
              </div>
            </div>
            <input
              type="radio"
              name="color-theme"
              value={theme.id}
              checked={localSelectedTheme === theme.id}
              onChange={(e) => {
                console.log('Radio button changed to:', e.target.value)
                setLocalSelectedTheme(e.target.value as 'light' | 'dark' | 'system')
              }}
              className="w-4 h-4 focus:outline-none focus:ring-0"
            />
          </label>
        ))}
      </div>

      <button
        onClick={handleApplyChanges}
        className="ml-auto block px-4 py-3 bg-blue-500 text-white text-preset-4 rounded-[.5rem] hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
      >
        Apply Changes
      </button>
    </div>
  )
}
