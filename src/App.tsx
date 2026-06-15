import { useState } from 'react';
import { NoteForm } from './components/NoteForm';
import { NoteList } from './components/NoteList';
import type { NewNote, Note } from './types';

function createNote({ title, content }: NewNote): Note {
  return {
    id: crypto.randomUUID(),
    title,
    content,
    createdAt: new Date().toISOString(),
  };
}

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);

  const handleAddNote = (newNote: NewNote) => {
    setNotes((current) => [createNote(newNote), ...current]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((current) => current.filter((note) => note.id !== id));
  };

  return (
    <main className="app">
      <header>
        <h1>Notes</h1>
        <p>Keep track of quick thoughts. Data is stored in memory only.</p>
      </header>
      <NoteForm onAdd={handleAddNote} />
      <NoteList notes={notes} onDelete={handleDeleteNote} />
    </main>
  );
}
