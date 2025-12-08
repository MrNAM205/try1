import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { put } from './lib/store.ts';
import legalTerms from './data/legalTerms.json';

// Seed the legal terms library if it doesn't exist
function seedLegalTerms() {
  const existingTerms = localStorage.getItem('legalTerms');
  if (!existingTerms) {
    legalTerms.forEach(term => {
      put('legalTerms', term.id, term);
    });
    console.log('Legal library seeded.');
  }
}

seedLegalTerms();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
