import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNote, updateNote } from '../store/store';
import { v4 as uuidv4 } from 'uuid';

export default function NoteForm({ existingNote, onClose }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(existingNote?.title || '');
  const [body, setBody] = useState(existingNote?.body || '');
  const [tags, setTags] = useState(existingNote?.tags || []);

  const allTags = ['Work', 'Personal', 'Urgent'];

  const handleSubmit = e => {
    e.preventDefault();
    const note = {
      id: existingNote?.id || uuidv4(),
      title,
      body,
      tags,
    };
    existingNote ? dispatch(updateNote(note)) : dispatch(addNote(note));
    onClose();
  };

  const toggleTag = tag => {
    setTags(tags.includes(tag) ? tags.filter(t => t !== tag) : [...tags, tag]);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-3">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        className="w-full border p-2 rounded"
        required
      />
      <textarea
        placeholder="Body (Markdown supported)"
        value={body}
        onChange={e => setBody(e.target.value)}
        className="w-full border p-2 rounded"
        rows={5}
        required
      />
      <div className="flex gap-2">
        {allTags.map(tag => (
          <button
            type="button"
            key={tag}
            onClick={() => toggleTag(tag)}
            className={`px-2 py-1 rounded border ${tags.includes(tag) ? 'bg-blue-500 text-white' : ''}`}
          >
            {tag}
          </button>
        ))}
      </div>
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
        Save Note
      </button>
    </form>
  );
}
