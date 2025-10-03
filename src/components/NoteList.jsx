import { useSelector } from 'react-redux';
import NoteItem from './NoteItem';

export default function NoteList({ filterTags, onEdit }) {
  const notes = useSelector(state => state.notes);
  const filteredNotes = filterTags.length
    ? notes.filter(note => filterTags.every(tag => note.tags.includes(tag)))
    : notes;

  if (!filteredNotes.length) return <p>No notes found.</p>;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {filteredNotes.map(note => (
        <NoteItem key={note.id} note={note} onEdit={onEdit} />
      ))}
    </div>
  );
}
