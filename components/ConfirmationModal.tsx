"use client"
import { useEffect, useRef } from 'react'
import archiveIcon from '../app/assets/images/icon-archive.svg'
import restoreIcon from '../app/assets/images/icon-restore.svg'
import deleteIcon from '../app/assets/images/icon-delete.svg'
import Image from 'next/image'

interface ConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description: string
  confirmText: string
  confirmButtonClass?: string
  isLoading?: boolean
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText,
  confirmButtonClass = "bg-red-600 hover:bg-red-700 focus:ring-red-500",
  isLoading = false
}: ConfirmationModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      dialog.showModal()
    } else {
      dialog.close()
    }
  }, [isOpen])

  const handleClose = () => {
    dialogRef.current?.close()
    onClose()
  }

  const handleConfirm = () => {
    onConfirm()
  }

  const icon = () => {
    if (confirmText === "Restore Note") {
      return restoreIcon
    } else if (confirmText === "Delete Note") {
      return deleteIcon
    } else {
      return archiveIcon
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="backdrop:bg-neutral-950/50 backdrop:backdrop-blur-sm bg-transparent border-none p-0 max-w-md w-full mx-4 fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
      onClose={handleClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      {/* Modal Card */}
      <div className="relative bg-white dark:bg-neutral-700 rounded-[.75rem] shadow-xl transform transition-all p-5 dark:border dark:border-neutral-600">
        
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-neutral-100 dark:bg-neutral-600 rounded-md flex items-center justify-center flex-shrink-0">
            <Image src={icon()} alt="icon" className="w-6 h-6 dark:invert" />
          </div>

          <div className="flex flex-col">
            <h3 id="modal-title" className="text-preset-3 text-neutral-950 dark:text-neutral-100 mb-1.5">
              {title}
            </h3>
            <p id="modal-description" className="text-preset-5 text-neutral-700 dark:text-neutral-300">
              {description}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-neutral-200 dark:border-neutral-600 mt-5 pt-4">
          <button
            onClick={handleClose}
            disabled={isLoading}
            className="px-4 py-2.5 bg-neutral-100 dark:bg-neutral-500 text-neutral-700 dark:text-neutral-200 text-preset-4 rounded-[.5rem] hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-neutral-100 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-neutral-700 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading}
            className={`px-4 py-2.5 text-preset-4 rounded-[.5rem] text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-neutral-100 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-neutral-700 disabled:opacity-50 ${confirmButtonClass}`}
          >
            {isLoading ? 'Processing...' : confirmText}
          </button>
        </div>
      </div>
    </dialog>
  )
}
