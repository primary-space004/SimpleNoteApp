import type { Note } from '../types';

interface NoteItemProps {
  note: Note;
  onDelete: (id: string) => void;
}

export function NoteItem({ note, onDelete }: NoteItemProps) {
  const formattedDate = new Date(note.createdAt).toLocaleString();

  return (
    <article className="note-item">
      <div className="note-item__header">
        <h3>{note.title}</h3>
        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(note.id)}
          aria-label={`Delete note: ${note.title}`}
        >
          Delete
        </button>
      </div>
      <p>{note.content}</p>
      <time dateTime={note.createdAt}>{formattedDate}</time>
    </article>
  );
}
