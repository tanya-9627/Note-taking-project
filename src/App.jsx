import React, { useState } from 'react';
import NoteForm from './Components/NoteForm';
import NoteList from './Components/NoteList';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);

  const addNote = (note) => {
    setNotes([...notes, { ...note, id: Date.now() }]);
  };

  const updateNote = (updatedNote) => {
    setNotes(notes.map(n => n.id === updatedNote.id ? updatedNote : n));
    setEditNote(null);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="app">
      <h1>Note-Taking App</h1>
      <NoteForm addNote={addNote} editNote={editNote} updateNote={updateNote} />
      <NoteList notes={notes} deleteNote={deleteNote} setEditNote={setEditNote} />
    </div>
  );
}

export default App;