import { configureStore, createSlice } from '@reduxjs/toolkit';

// Load from localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('notes');
    return serializedState ? JSON.parse(serializedState) : [];
  } catch {
    return [];
  }
};

const notesSlice = createSlice({
  name: 'notes',
  initialState: loadState(),
  reducers: {
    addNote: (state, action) => { state.push(action.payload); },
    updateNote: (state, action) => {
      const index = state.findIndex(n => n.id === action.payload.id);
      if (index >= 0) state[index] = action.payload;
    },
    deleteNote: (state, action) => state.filter(n => n.id !== action.payload),
  },
});

export const { addNote, updateNote, deleteNote } = notesSlice.actions;

const store = configureStore({
  reducer: { notes: notesSlice.reducer },
});

// Save to localStorage
store.subscribe(() => {
  localStorage.setItem('notes', JSON.stringify(store.getState().notes));
});

export default store;
