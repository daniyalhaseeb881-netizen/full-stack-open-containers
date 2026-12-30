import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_BACKEND_URL || '/api'

export default function App() {
  const [notes, setNotes] = useState([])
  const [content, setContent] = useState('')

  const fetchNotes = async () => {
    const res = await axios.get(`${API_URL}/notes`)
    setNotes(res.data)
  }

  useEffect(() => {
    fetchNotes()
  }, [])

  const addNote = async (e) => {
    e.preventDefault()
    if (!content.trim()) return
    const res = await axios.post(`${API_URL}/notes`, { content })
    setNotes([res.data, ...notes])
    setContent('')
  }

  const deleteNote = async (id) => {
    await axios.delete(`${API_URL}/notes/${id}`)
    setNotes(notes.filter((n) => n._id !== id))
  }

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Containerized Notes App</h1>
      <form onSubmit={addNote} style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a note..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Add</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notes.map((note) => (
          <li
            key={note._id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderBottom: '1px solid #ddd',
            }}
          >
            <span>{note.content}</span>
            <button onClick={() => deleteNote(note._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
