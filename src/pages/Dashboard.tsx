// src/pages/Dashboard.tsx
import React, { useState, useEffect } from "react";
import { getCurrentUser, logout } from "../services/auth";
import { useNavigate } from "react-router-dom";

interface Note {
  id: string;
  text: string;
}

const Dashboard: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [noteText, setNoteText] = useState("");
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/signin");
    }
  }, [navigate]);

  const addNote = () => {
    if (!noteText.trim()) return;
    setNotes([...notes, { id: Date.now().toString(), text: noteText }]);
    setNoteText("");
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <h1 className="text-2xl font-bold mb-2">Welcome, {user?.name}</h1>
      <p className="text-gray-600 mb-4">Email: {user?.email}</p>

      <div className="bg-white shadow-md rounded-lg p-4 w-full max-w-md">
        <h2 className="text-lg font-semibold mb-2">Your Notes</h2>
        <div className="flex mb-3">
          <input
            type="text"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Enter a note"
            className="flex-1 border px-3 py-2 rounded-l-lg"
          />
          <button onClick={addNote} className="bg-blue-600 text-white px-4 rounded-r-lg">Add</button>
        </div>
        <ul>
          {notes.map((note) => (
            <li key={note.id} className="flex justify-between items-center border-b py-2">
              {note.text}
              <button onClick={() => deleteNote(note.id)} className="text-red-500">Delete</button>
            </li>
          ))}
        </ul>
      </div>

      <button onClick={handleLogout} className="mt-4 bg-gray-600 text-white px-4 py-2 rounded-lg">
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
