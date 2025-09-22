"use client"
 import archiveIcon from '../app/assets/images/icon-archive.svg'
 import restoreIcon from '../app/assets/images/icon-restore.svg'
 import Image from 'next/image'
 import deleteIcon from '../app/assets/images/icon-delete.svg'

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
  if (!isOpen) return null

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
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Background overlay */}
      <div 
        className="absolute inset-0 bg-neutral-950/50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-xl max-w-md w-full mx-4 transform transition-all pt-5 px-5 pb-4">
        <div className="flex gap-6">
            <div className='w-10 h-10 bg-neutral-100 rounded-[0.5rem] flex items-center justify-center flex-shrink-0'>
                {/* <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className='w-6 h-6'><path stroke="#0E121B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 7.782v8.435C21 19.165 18.919 21 15.974 21H8.026C5.081 21 3 19.165 3 16.216V7.782C3 4.834 5.081 3 8.026 3h7.948C18.919 3 21 4.843 21 7.782Z"/><path stroke="#0E121B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m15 14-3.002 3L9 14M11.998 17v-7M20.934 7H3.059"/></svg> */}
                <Image src={icon()} alt="icon" className='w-6 h-6' />
            </div>

            <div className="flex flex-col gap-1.5">
                {/* Title */}
                <h3 className="text-preset-3 text-neutral-950 mb-1.5">
                    {title}
                </h3>
          
                {/* Description */}
                <p className="text-preset-5 text-neutral-700 mb-5">
                    {description}
                </p>
            </div>
        </div>
          
          
          {/* Buttons */}
          <div className="flex justify-end space-x-4 border-t border-neutral-200 pt-4">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="py-3 px-4 bg-neutral-100 text-neutral-600 text-preset-4 rounded-[.5rem] hover:bg-neutral-200 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2 focus:ring-offset-white cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={isLoading}
              className={`px-4 py-3 text-preset-4 rounded-[.5rem] cursor-pointer text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2 focus:ring-offset-white disabled:opacity-50 ${confirmButtonClass}`}
            >
              {isLoading ? 'Processing...' : confirmText}
            </button>
          </div>
       
      </div>
    </div>
  )
}
