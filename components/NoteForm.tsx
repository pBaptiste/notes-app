"use client"

import { useState, useEffect } from 'react'
import { createNote, updateNote, archiveNote, unarchiveNote, deleteNote } from '@/auth/actions'
import { useRouter } from 'next/navigation'
import ConfirmationModal from './ConfirmationModal'
import { useToast } from '@/hooks/useToast'
import ToastContainer from './ToastContainer'

interface Note {
  id: string
  title: string
  text: string
  archived: boolean
  createdAT: Date
  updatedAt: Date
  tags: Array<{
    id: string
    name: string
  }>
}

interface NoteFormProps {
  note?: Note
}

export default function NoteForm({ note }: NoteFormProps) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [tags, setTags] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isArchiving, setIsArchiving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showArchiveModal, setShowArchiveModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const router = useRouter()
  const { toasts, removeToast, showSuccess } = useToast()

  // Populate form with existing note data if editing
  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setText(note.text)
      setTags(note.tags.map(tag => tag.name).join(', '))
    }
  }, [note])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title.trim() || !text.trim()) {
      alert('Please fill in both title and content')
      return
    }

    setIsSubmitting(true)
    try {
      if (note) {
        // Update existing note
        await updateNote(note.id, title, text, tags)
        showSuccess('Note Updated', 'All Notes', '/')
        router.push(`/notes/${note.id}`)
      } else {
        // Create new note
        const newNote = await createNote(title, text, tags)
        showSuccess('Note Created', 'All Notes', '/')
        router.push(`/notes/${newNote.id}`)
      }
    } catch (error) {
      console.error('Failed to save note:', error)
      alert('Failed to save note. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleArchiveClick = () => {
    setShowArchiveModal(true)
  }

  const handleDeleteClick = () => {
    setShowDeleteModal(true)
  }

  const handleArchiveConfirm = async () => {
    if (!note) return
    
    setIsArchiving(true)
    try {
      if (note.archived) {
        await unarchiveNote(note.id)
        showSuccess('Note Restored', 'All Notes', '/')
      } else {
        await archiveNote(note.id)
        showSuccess('Note Archived', 'Archived Notes', '/archived')
      }
      setShowArchiveModal(false)
      router.push('/')
    } catch (error) {
      console.error('Failed to archive note:', error)
      alert('Failed to archive note. Please try again.')
    } finally {
      setIsArchiving(false)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!note) return

    setIsDeleting(true)
    try {
      await deleteNote(note.id)
      showSuccess('Note Deleted', 'All Notes', '/')
      setShowDeleteModal(false)
      router.push('/')
    } catch (error) {
      console.error('Failed to delete note:', error)
      alert('Failed to delete note. Please try again.')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="flex-1 h-full flex bg-white dark:bg-neutral-950">
      <div className="h-full basis-[36.75rem] border-r border-neutral-200 dark:border-neutral-800">
        <div className="py-5 px-6 h-full ">
          
          <form onSubmit={handleSubmit} className="flex flex-col h-full">
            {/* Title */}
            <div className='mb-4'>
              <label htmlFor="title" className="sr-only">
                Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-preset-1 text-neutral-950 dark:text-white focus:outline-none bg-transparent"
                placeholder="Enter a title..."
                required
              />
            </div>

            {/* Tags */}
            <div className='flex items-center gap-[4.313rem] mb-3'>
              <div className="flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" className='stroke-current'>
                      <path  strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3.016 5.966c.003-1.411 1.07-2.677 2.456-2.916.284-.05 3.616-.042 4.995-.041 1.364 0 2.527.491 3.49 1.452 2.045 2.042 4.088 4.085 6.128 6.13 1.208 1.21 1.224 3.066.022 4.28a805.496 805.496 0 0 1-5.229 5.228c-1.212 1.201-3.069 1.186-4.279-.022-2.064-2.058-4.127-4.115-6.182-6.182-.795-.8-1.264-1.766-1.368-2.895-.084-.903-.035-4.26-.033-5.034Z" clipRule="evenodd"/>
                      <path  strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.907 8.315a1.607 1.607 0 0 1-1.61 1.583c-.872-.002-1.599-.73-1.594-1.596a1.604 1.604 0 0 1 1.633-1.607c.864.003 1.575.736 1.571 1.62Z" clipRule="evenodd"/>
                </svg>
                <label htmlFor="tags" className="text-preset-5 text-neutral-700 dark:text-neutral-300">
                  Tags
                </label>
              </div>
              
              <input
                type="text"
                id="tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full focus:outline-none text-preset-5 text-neutral-950 dark:text-white dark:placeholder:text-neutral-300 bg-transparent"
                placeholder="Add tags separated by commas (e.g. Work, Planning)"
              />
            </div>
            {/* Last edited */}
            <div className="flex items-center gap-7 pb-4">
                <div className="flex items-center gap-1.5 text-preset-5 text-neutral-700 dark:text-neutral-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className='fill-current dark:invert'>
                    <path fillRule="evenodd" clipRule="evenodd" d="M12.2505 3.75C7.69378 3.75 4.00049 7.44329 4.00049 12C4.00049 16.5558 7.69384 20.25 12.2505 20.25C16.8072 20.25 20.5005 16.5558 20.5005 12C20.5005 7.44329 16.8072 3.75 12.2505 3.75ZM2.50049 12C2.50049 6.61487 6.86536 2.25 12.2505 2.25C17.6356 2.25 22.0005 6.61487 22.0005 12C22.0005 17.3841 17.6357 21.75 12.2505 21.75C6.8653 21.75 2.50049 17.3841 2.50049 12Z" fill="#2B303B"/>
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.9224 7.82666C12.3366 7.82666 12.6724 8.16245 12.6724 8.57666V12.2493L15.4819 13.9283C15.8375 14.1408 15.9535 14.6013 15.741 14.9569C15.5285 15.3124 15.068 15.4284 14.7124 15.2159L11.5376 13.3186C11.3111 13.1832 11.1724 12.9388 11.1724 12.6748V8.57666C11.1724 8.16245 11.5082 7.82666 11.9224 7.82666Z" fill="#2B303B"/>
                  </svg>
                  Last edited
                </div>

                <span className="text-preset-5 text-neutral-700 dark:text-neutral-300">
                  {note?.updatedAt ? new Date(note.updatedAt).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      }) : 
                      <span className='text-neutral-400'>Not yet saved</span>
                    }
                </span>
    
              </div>

            {/* Content */}
            <div className='border-t border-neutral-200 dark:border-neutral-800 pt-4 h-full'>
              <label htmlFor="text" className="sr-only">
                Content
              </label>
              <textarea
                id="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={12}
                className="w-full focus:outline-none resize-none text-neutral-800 dark:text-neutral-100 text-preset-5 whitespace-pre-wrap leading-relaxed bg-transparent"
                placeholder="Start typing your note here…..."
                required
              />
            </div>

            {/* Submit Button */}
            <div className="flex items-center gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <button
                type="submit"
                disabled={isSubmitting}
                className="py-3 px-4 bg-blue-500 hover:bg-blue-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2 focus:ring-offset-white text-white text-preset-4 rounded-[.5rem] cursor-pointer"
              >
                {isSubmitting ? 'Saving...' : 'Save Note'}
              </button>

              <button
                type="button"
                onClick={() => router.back()}
                className="py-3 px-4 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-preset-4 rounded-[.5rem] hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-neutral-800 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* Action Buttons - Only show when editing existing note */}
      {note && (
        <div className="flex flex-col space-y-3 pl-4 py-5 basis-[16.125rem] h-full bg-white dark:bg-neutral-950">
          <button
            onClick={handleArchiveClick}
            className="flex w-full items-center gap-2 px-4 py-3 text-neutral-950 dark:text-white text-preset-4 rounded-[.5rem] border border-neutral-300 dark:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-800 focus:outline-none focus:border-neutral-950 dark:focus:border-neutral-300 focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-neutral-800 cursor-pointer group transition-all duration-300"
          >
            {
              note.archived ? 
              (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" className='fill-current group-hover:fill-blue-500 transition-colors '>
                <path fillRule="evenodd" d="M3.708 7.404a.75.75 0 0 1 .983.398l1.316 3.114L9.1 9.608a.75.75 0 0 1 .584 1.382L5.9 12.59a.75.75 0 0 1-.983-.4L3.309 8.387a.75.75 0 0 1 .4-.982Z" clipRule="evenodd"/>
                <path  fillRule="evenodd" d="M12.915 5.664c-3.447 0-6.249 2.746-6.335 6.16a.75.75 0 0 1-1.5-.038c.108-4.228 3.575-7.622 7.835-7.622a7.838 7.838 0 0 1 7.835 7.835 7.833 7.833 0 0 1-7.835 7.835 7.843 7.843 0 0 1-6.457-3.384.75.75 0 1 1 1.232-.856 6.343 6.343 0 0 0 5.225 2.74 6.333 6.333 0 0 0 6.335-6.335 6.339 6.339 0 0 0-6.335-6.335Z" clipRule="evenodd"/>
              </svg> )
              : 
              (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" className='stroke-current group-hover:stroke-blue-500 transition-colors'>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 7.782v8.435C21 19.165 18.919 21 15.974 21H8.026C5.081 21 3 19.165 3 16.216V7.782C3 4.834 5.081 3 8.026 3h7.948C18.919 3 21 4.843 21 7.782Z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m15 14-3.002 3L9 14M11.998 17v-7M20.934 7H3.059"/>
            </svg>)
            }
            
            {note.archived ? 'Restore Note' : 'Archive Note'}
          </button>
          <button
            onClick={handleDeleteClick}
            className="flex w-full items-center gap-2 px-4 py-3 text-neutral-950 dark:text-white text-preset-4 rounded-[.5rem] border border-neutral-300 dark:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-800 focus:outline-none focus:border-neutral-950 dark:focus:border-neutral-300 focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-neutral-800 cursor-pointer group transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 25" className='stroke-current group-hover:stroke-blue-500 transition-colors'>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m14.852 3.879.818 1.785h2.64c.811 0 1.47.658 1.47 1.47V8.22c0 .555-.45 1.005-1.006 1.005H5.005C4.45 9.226 4 8.776 4 8.221V7.133c0-.811.658-1.47 1.47-1.47h2.639l.818-1.784c.246-.536.78-.879 1.37-.879h3.185c.59 0 1.125.343 1.37.879ZM18.24 9.3v8.686c0 1.665-1.333 3.014-2.977 3.014H8.517c-1.644 0-2.977-1.349-2.977-3.014V9.301M10.2 12.816v4.509m3.38-4.509v4.509"/>
            </svg>
            Delete Note
          </button>
        </div>
      )}
      
      {/* Archive/Restore Modal */}
      <ConfirmationModal
        isOpen={showArchiveModal}
        onClose={() => setShowArchiveModal(false)}
        onConfirm={handleArchiveConfirm}
        title={note?.archived ? "Restore Note" : "Archive Note"}
        description={note?.archived 
          ? "This note will be restored and moved back to your main notes list." 
          : "Are you sure you want to archive this note? You can find it in the Archived Notes section and restore it anytime."
        }
        confirmText={note?.archived ? "Restore Note" : "Archive Note"}
        confirmButtonClass="bg-blue-500 hover:bg-blue-700"
        isLoading={isArchiving}
      />

      {/* Delete Modal */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Note"
        description="Are you sure you want to permanently delete this note? This action cannot be undone."
        confirmText="Delete Note"
        confirmButtonClass="bg-red-500 hover:bg-red-700"
        isLoading={isDeleting}
      />

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
      
    </div>
  )
}
