import { useEffect, useState } from 'react'
import './App.css'
import axios, { AxiosResponse } from 'axios';
import { NoteDto, NoteType } from './types';
import Note from './components/Note';

export default function App() {

  const emptyNote: NoteDto = {
    title: "",
    content: ""
  };

  const [newNote, setNewNote] = useState<NoteDto>(emptyNote);
  const [notes, setNotes] = useState<NoteType[]>([]);

  const fetchNotes = () => {
    axios.get("/api/note")
      .then(res => {
        setNotes(res.data);
      });
  }

  const updateForm = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewNote(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const saveNote = () => {
    console.log(newNote)
    axios.post<NoteDto, AxiosResponse<NoteType>>("/api/note", newNote)
      .then(res => {
        setNotes([res.data, ...notes]);
        setNewNote(emptyNote)
      });
  }

  const updateNote = (id: number, newNote: NoteDto) => {
    axios.put(`/api/note/${id}`, newNote)
      .then(res => {
        setNotes(notes.map(n => n.id === id && res.data));
      })
  }

  const deleteNote = (id: number) => {
    axios.delete(`/api/note/${id}`)
      .then(fetchNotes)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    saveNote();
  }

  useEffect(fetchNotes, []);

  return (
    <>
      <h1>Notes</h1>
      <div className="container">
        {notes.map((note, index) => <Note key={index} note={note} onDelete={deleteNote} onUpdate={updateNote} />)}
      </div>
      <div className="add-note">
        <form onSubmit={handleSubmit}>
          <input id="new-note-title" type="text" name="title" value={newNote.title} onChange={updateForm}></input>
          <input id="new-note-content" type="text" name="content" value={newNote.content} onChange={updateForm}></input>
          <button id="submit-note" type="submit">add note</button>
        </form>
      </div>
    </>
  )
}
