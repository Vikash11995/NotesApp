export default function TagFilter({ selectedTags, onToggle }) {
  const allTags = ['Work', 'Personal', 'Urgent'];

  return (
    <div className="flex gap-2 mb-4">
      {allTags.map(tag => (
        <button
          key={tag}
          type="button"
          onClick={() => onToggle(tag)}
          className={`px-3 py-1 rounded border ${selectedTags.includes(tag) ? 'bg-blue-500 text-white' : ''}`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
