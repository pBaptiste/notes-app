import { getNoteById, getNotes, searchNotes } from '@/auth/actions'
import { notFound } from 'next/navigation'
import NotesHeader from '@/components/NotesHeader'
import NotesList from '@/components/NotesList'
import NoteForm from '@/components/NoteForm'

interface NotePageProps {
  params: {
    id: string
  }
  searchParams: {
    q?: string
  }
}

export default async function NotePage({ params, searchParams }: NotePageProps) {
  try {
    const note = await getNoteById(params.id)
    const query = searchParams.q
    // Determine if we should show archived or regular notes based on the note's archived status
    const notes = query ? await searchNotes(query, note.archived) : await getNotes(note.archived)
    
    return (
      <div className="flex flex-col h-full">
        <NotesHeader title={note.title} />
        <div className="flex-1 flex overflow-hidden">
          <NotesList notes={notes} searchQuery={query} showCreateButton={!note.archived} />
          <NoteForm note={note} />
        </div>
      </div>
    )
  } catch (error) {
    notFound()
  }
}
