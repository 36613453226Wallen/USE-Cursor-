import { randomUUID } from 'node:crypto';

/**
 * Tiny in-memory notes store. Kept separate from the HTTP layer so it can be
 * unit-tested without starting a server.
 */
export function createStore(seed = []) {
  const notes = new Map();

  for (const text of seed) {
    const id = randomUUID();
    notes.set(id, { id, text, createdAt: new Date().toISOString() });
  }

  return {
    list() {
      return [...notes.values()].sort((a, b) =>
        a.createdAt < b.createdAt ? 1 : -1,
      );
    },
    add(text) {
      const trimmed = String(text ?? '').trim();
      if (!trimmed) {
        throw new Error('Note text is required');
      }
      const note = {
        id: randomUUID(),
        text: trimmed,
        createdAt: new Date().toISOString(),
      };
      notes.set(note.id, note);
      return note;
    },
    remove(id) {
      return notes.delete(id);
    },
  };
}
