import { useEffect, useState } from 'react';

const API = '/api/notes';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function refresh() {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setNotes(await res.json());
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function addNote(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setText('');
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: value }),
      });
      if (!res.ok) throw new Error(`Could not add note (${res.status})`);
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeNote(id) {
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (!res.ok && res.status !== 204) {
        throw new Error(`Could not delete note (${res.status})`);
      }
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app">
      <header className="header">
        <h1>Notes</h1>
        <p className="subtitle">A tiny full-stack demo running in your Cloud Agent environment</p>
      </header>

      <form className="composer" onSubmit={addNote}>
        <input
          className="composer__input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note and press Add…"
          aria-label="Note text"
        />
        <button className="composer__button" type="submit">
          Add
        </button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}

      {loading ? (
        <p className="empty">Loading…</p>
      ) : notes.length === 0 ? (
        <p className="empty">No notes yet. Add your first one above.</p>
      ) : (
        <ul className="notes">
          {notes.map((note) => (
            <li className="note" key={note.id}>
              <span className="note__text">{note.text}</span>
              <button
                className="note__delete"
                onClick={() => removeNote(note.id)}
                aria-label={`Delete note: ${note.text}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
