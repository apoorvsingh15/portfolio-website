import React from 'react';
import ReactDOM from 'react-dom/client';
import '../index.css';
import '../css/App.css';
import './jugaad.css';
import JugaadPage from './JugaadPage';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <JugaadPage />
  </React.StrictMode>
);
