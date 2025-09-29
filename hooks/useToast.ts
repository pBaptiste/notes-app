"use client"

import { useState, useCallback } from 'react'
import { ToastProps } from '@/components/Toast'

export function useToast() {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const addToast = useCallback((toast: Omit<ToastProps, 'id' | 'onClose'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newToast: ToastProps = {
      ...toast,
      id,
      onClose: () => removeToast(id)
    }
    
    setToasts(prev => [...prev, newToast])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const showSuccess = useCallback((title: string, linkText: string, linkHref: string) => {
    addToast({ title, linkText, linkHref })
  }, [addToast])

  return {
    toasts,
    addToast,
    removeToast,
    showSuccess
  }
}
