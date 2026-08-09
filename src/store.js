import { createStore } from 'redux';
import undoable from 'redux-undo';
import rootReducer from './reducers';

const initHistory = JSON.parse(localStorage.getItem('state') || 'null');

/* eslint-disable no-underscore-dangle */
const args = [
  undoable(rootReducer, {
    limit: 11, // set a limit for the history
    ignoreInitialState: true
  })
];
// Load localStorage data if available
if (initHistory) {
  args.push(initHistory);
}

if (window.__REDUX_DEVTOOLS_EXTENSION__) {
  args.push(window.__REDUX_DEVTOOLS_EXTENSION__());
}

const store = createStore(...args);

// Call this function while redux state changed,
// this callback save redux state to localStorage
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem('state', JSON.stringify(state));
});

export default store;
