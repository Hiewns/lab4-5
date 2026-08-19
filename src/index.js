import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import CourseProvider from './providers/CourseProvider';
import 'bootstrap/dist/css/bootstrap.min.css'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CourseProvider>
      <App />
    </CourseProvider>
  </React.StrictMode>
);