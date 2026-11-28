import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

// Używane wyłącznie podczas budowania (scripts/prerender.mjs) do wygenerowania statycznego HTML.
export function render(): string {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
