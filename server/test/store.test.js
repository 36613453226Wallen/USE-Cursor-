import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../src/store.js';

test('adds and lists notes', () => {
  const store = createStore();
  const note = store.add('hello');
  assert.equal(note.text, 'hello');
  assert.equal(store.list().length, 1);
});

test('rejects empty notes', () => {
  const store = createStore();
  assert.throws(() => store.add('   '), /required/);
});

test('removes notes', () => {
  const store = createStore();
  const note = store.add('temp');
  assert.equal(store.remove(note.id), true);
  assert.equal(store.list().length, 0);
  assert.equal(store.remove('missing'), false);
});
