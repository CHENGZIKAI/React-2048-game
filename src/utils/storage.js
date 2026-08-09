const STORAGE_KEY = 'react-2048:state:v1';
const LEGACY_STORAGE_KEY = 'state';

function loadGameState(storage) {
  try {
    const current = storage.getItem(STORAGE_KEY);
    const raw = current || storage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;
    const state = JSON.parse(raw);
    if (!current) storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return state;
  } catch {
    return null;
  }
}

function saveGameState(storage, state) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

module.exports = { loadGameState, saveGameState, STORAGE_KEY };
