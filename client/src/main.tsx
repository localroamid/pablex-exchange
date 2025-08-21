import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Evitar cualquier cache o service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(registration => registration.unregister());
  });
}

// Limpiar cache del navegador
if ('caches' in window) {
  caches.keys().then(names => {
    names.forEach(name => caches.delete(name));
  });
}

console.log('🚀 Pablex Exchange iniciado - Sin actualizaciones automáticas');

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);