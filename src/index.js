import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import './assets/styles/normalize.scss';
import './assets/styles/index.scss';
import Layouts from './layouts';
import store from './store';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <Layouts />
  </Provider>
);
