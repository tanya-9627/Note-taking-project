function Note({ note, deleteNote, setEditNote }) {
  return (
    <div className="note">
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <div className="buttons">
        <button onClick={() => setEditNote(note)}>Edit</button>
        <button onClick={() => deleteNote(note.id)}>Delete</button>
      </div>
    </div>
  );
}

export default Note;