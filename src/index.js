import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import './assets/styles/normalize.scss';
import './assets/styles/index.scss';
import Layouts from './layouts';
import store from './store';

ReactDOM.render(
  <Provider store={store}>
    <Layouts />
  </Provider>,
  document.getElementById('root')
);
