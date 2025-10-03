import { useState } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import TagFilter from './components/TagFilter';

export default function App() {
  const [filterTags, setFilterTags] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const toggleTag = tag => {
    setFilterTags(filterTags.includes(tag)
      ? filterTags.filter(t => t !== tag)
      : [...filterTags, tag]
    );
  };

  return (
    <div className="max-w-full min-h-screen mx-auto p-4 ">
      <h1 className="text-3xl font-bold mb-4">Notes App</h1>
      <TagFilter selectedTags={filterTags} onToggle={toggleTag} />
      <button
        className="mb-4 bg-green-500 text-white px-4 py-2 rounded"
        onClick={() => { setShowForm(true); setEditingNote(null); }}
      >
        Add Note
      </button>
      {showForm && (
        <NoteForm
          existingNote={editingNote}
          onClose={() => setShowForm(false)}
        />
      )}
      <NoteList filterTags={filterTags} onEdit={note => { setEditingNote(note); setShowForm(true); }} />
    </div>
  );
}
