import { getNotes, searchNotes } from '@/auth/actions'
import NotesHeader from '../components/NotesHeader'
import NotesList from '../components/NotesList'
import NoteForm from '../components/NoteForm'
import { redirect } from 'next/navigation'

interface HomeProps {
  searchParams: {
    q?: string
  }
}

export default async function Home({ searchParams }: HomeProps) {
  const query = searchParams.q
  const notes = query ? await searchNotes(query, false) : await getNotes(false)

  // If there are notes available, automatically show the first one
  if (notes.length > 0) {
    redirect(`/notes/${notes[0].id}${query ? `?q=${encodeURIComponent(query)}` : ''}`)
  }

  return (
    <div className="flex flex-col h-full">
      <NotesHeader title="All Notes" />
      <div className="flex-1 flex overflow-hidden">
        <NotesList notes={notes} searchQuery={query} />
        <div className="flex-1 p-6 ">
          <div className="text-center text-gray-500 mt-20">
            <p className="text-lg">You don't have any notes yet</p>
            <p className="text-sm mt-2">Create a new note to get started</p>
          </div>
        </div>
      </div>
    </div>
  );
}
