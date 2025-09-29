import { getNotes, searchNotes } from '@/auth/actions'
import NotesHeader from '@/components/NotesHeader'
import NotesList from '@/components/NotesList'
import { redirect } from 'next/navigation'

interface ArchivedPageProps {
  searchParams: {
    q?: string
  }
}

export default async function ArchivedPage({ searchParams }: ArchivedPageProps) {
  const query = searchParams.q
  const notes = query ? await searchNotes(query, true) : await getNotes(true) // true = archived

  // If there are archived notes available, automatically show the first one
  if (notes.length > 0) {
    redirect(`/notes/${notes[0].id}${query ? `?q=${encodeURIComponent(query)}` : ''}`)
  }

  return (
    <div className="flex flex-col bg-white dark:bg-neutral-950 h-full">
      <NotesHeader title="Archived Notes" />
      <div className="flex-1 flex overflow-hidden">
        <NotesList notes={notes} searchQuery={query} showCreateButton={false} />
      
      </div>
    </div>
  );
}
