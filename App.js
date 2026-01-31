import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import Form from './components/Form/Form';
import Notes from './components/Notes/Notes';
import Modal from './components/Modal/Modal';
import './App.css';

const App = () =>{
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      setNotes([
        { title: "Welcome Note", text: "This is your first note. Click to edit!" },
        { title: "Shopping List", text: "Buy groceries, milk, eggs, and bread" },
        { title: "Meeting Notes", text: "Discuss project timeline and deliverables" }
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  const updateNote = (index, updatedNote) => {
    const newNotes = [...notes];
    newNotes[index] = updatedNote;
    setNotes(newNotes);
  };

  return (
    <div className="app">
      <Navbar />
      <div className="container">
        <Sidebar />
        <div className="content">
          <Form addNote={addNote} />
          <Notes notes={notes} onDelete={deleteNote} onUpdate={updateNote} />
        </div>
      </div>
      <Modal />
    </div>
  );
}

export default App;
