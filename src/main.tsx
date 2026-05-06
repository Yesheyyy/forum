import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './store/AuthContext';
import { PostsProvider } from './store/PostsContext';
import { initializeStorage, initializePasswords } from './lib/storage';
import './index.css';

// Initialize seed data
initializeStorage();
initializePasswords();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <PostsProvider>
        <App />
      </PostsProvider>
    </AuthProvider>
  </React.StrictMode>
);
