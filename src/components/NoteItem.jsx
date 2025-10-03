import { useDispatch } from 'react-redux';
import { deleteNote } from '../store/store';
import ReactMarkdown from 'react-markdown';
import { FaEdit ,FaTrash} from 'react-icons/fa';

export default function NoteItem({ note, onEdit }) {
  const dispatch = useDispatch();

  return (
    <div className="border p-4 rounded shadow space-y-2">
      <div className="flex justify-between items-center">
        <h2 className="font-bold">{note.title}</h2>
        <div className="flex gap-2">
          <button onClick={() => onEdit(note)} className="text-blue-500"><FaEdit size={18} /></button>
          <button onClick={() => dispatch(deleteNote(note.id))} className="text-red-500"><FaTrash/></button>
        </div>
      </div>
      <div className="text-gray-700"><ReactMarkdown>{note.body}</ReactMarkdown></div>
      <div className="flex gap-2">
        {note.tags.map(tag => (
          <span key={tag} className="text-sm bg-gray-200 px-2 py-1 rounded">{tag}</span>
        ))}
      </div>
    </div>
  );
}
