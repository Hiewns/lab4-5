import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css'
import SyllabusProvider from './providers/SyllabusProvider';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <SyllabusProvider>
      <App />
    </SyllabusProvider>
  </React.StrictMode>
);