import { FormEvent, useState } from 'react';
import type { NewNote } from '../types';

interface NoteFormProps {
  onAdd: (note: NewNote) => void;
}

const emptyNote: NewNote = { title: '', content: '' };

export function NoteForm({ onAdd }: NoteFormProps) {
  const [form, setForm] = useState<NewNote>(emptyNote);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = form.title.trim();
    const content = form.content.trim();

    if (!title || !content) {
      return;
    }

    onAdd({ title, content });
    setForm(emptyNote);
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>Add a note</h2>
      <label htmlFor="title">Title</label>
      <input
        id="title"
        type="text"
        placeholder="Note title"
        value={form.title}
        onChange={(event) => setForm({ ...form, title: event.target.value })}
      />
      <label htmlFor="content">Content</label>
      <textarea
        id="content"
        placeholder="Write your note..."
        rows={4}
        value={form.content}
        onChange={(event) => setForm({ ...form, content: event.target.value })}
      />
      <button type="submit">Add note</button>
    </form>
  );
}
