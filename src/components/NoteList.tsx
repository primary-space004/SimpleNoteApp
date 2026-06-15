import type { Note } from '../types';
import { NoteItem } from './NoteItem';

interface NoteListProps {
  notes: Note[];
  onDelete: (id: string) => void;
}

export function NoteList({ notes, onDelete }: NoteListProps) {
  if (notes.length === 0) {
    return <p className="empty-state">No notes yet. Add your first note above.</p>;
  }

  return (
    <section className="note-list">
      <h2>Saved notes ({notes.length})</h2>
      <div className="note-list__items">
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}
