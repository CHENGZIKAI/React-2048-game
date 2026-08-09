import { createStore } from 'redux';
import undoable from 'redux-undo';
import rootReducer from './reducers';
import { loadGameState, saveGameState } from './utils/storage';

const initHistory = loadGameState(localStorage);

const reducer = undoable(rootReducer, {
  limit: 11,
  ignoreInitialState: true
});
const store = initHistory
  ? createStore(reducer, initHistory)
  : createStore(reducer);

// Call this function while redux state changed,
// this callback save redux state to localStorage
store.subscribe(() => {
  const state = store.getState();
  saveGameState(localStorage, state);
});

export default store;
