"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'

export interface ToastProps {
  id: string
  title: string
  linkText: string
  linkHref: string
  duration?: number
  onClose: (id: string) => void
}

export default function Toast({ id, title, linkText, linkHref, duration = 4000, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 10)
    return () => clearTimeout(timer)
  }, [])

  // useEffect(() => {
  //   // Auto-close after duration
  //   const timer = setTimeout(() => {
  //     handleClose()
  //   }, duration)

  //   return () => clearTimeout(timer)
  // }, [duration])

  const handleClose = () => {
    setIsLeaving(true)
    setTimeout(() => {
      onClose(id)
    }, 300) // Match transition duration
  }

  return (
    <div
      className={`
        transform transition-all duration-300 ease-in-out
        ${isVisible && !isLeaving 
          ? 'translate-x-0 opacity-100' 
          : 'translate-x-full opacity-0'
        }
      `}
    >
          <div className="w-[390px] bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-600 rounded-[.5rem] shadow-lg pointer-events-auto overflow-hidden">
        <div className="p-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Green Success Icon */}
              <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              
              {/* Action Text */}
                  <span className="text-preset-6 text-neutral-950 dark:text-neutral-100">
                    {title}
                  </span>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Link */}
              <Link 
                href={linkHref}
                className="text-preset-6 text-neutral-950 dark:text-neutral-100 underline"
              >
                {linkText}
              </Link>
              
              {/* Close Button */}
              <button
                onClick={handleClose}
                    className="flex-shrink-0 w-4 h-4 text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors cursor-pointer"
                aria-label="Close notification"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
