import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './shared/assets/fonts/fonts.css';
import App from './app/App';
import { BrowserRouter } from 'react-router';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);


