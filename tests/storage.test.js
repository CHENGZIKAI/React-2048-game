const assert = require('node:assert/strict');
const test = require('node:test');

const { loadGameState, saveGameState, STORAGE_KEY } = require('../src/utils/storage');

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    value: key => values.get(key)
  };
}

test('game state uses a versioned key and survives malformed storage', () => {
  const storage = memoryStorage({ [STORAGE_KEY]: '{not-json' });

  assert.equal(loadGameState(storage), null);
  assert.equal(saveGameState(storage, { score: 8 }), true);
  assert.equal(storage.value(STORAGE_KEY), '{"score":8}');
});

test('legacy local state is read and migrated once', () => {
  const storage = memoryStorage({ state: '{"score":4}' });

  assert.deepEqual(loadGameState(storage), { score: 4 });
  assert.equal(storage.value(STORAGE_KEY), '{"score":4}');
});
