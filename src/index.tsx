import './index.css';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter, Routes, Route } from 'react-router';

import store from './store';
import { initOmdbClient } from './lib/omdb-api';

import App from './App';
import MovieDisplay from './display/components/MovieDisplay';

initOmdbClient();

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route index element={<App />} />
          <Route path=":imdbId" element={<MovieDisplay />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
