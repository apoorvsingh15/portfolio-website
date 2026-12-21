import React from 'react';
import ReactDOM from 'react-dom/client';
import '../index.css';
import '../css/App.css';
import './sandsort.css';
import SandSortPage from './SandSortPage';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <SandSortPage />
  </React.StrictMode>
);
