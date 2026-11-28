import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Zwraca poprawny adres URL albo null – zła wartość zmiennej nie może zablokować builda.
function parseUrl(value?: string): URL | null {
  try {
    return value ? new URL(value.trim()) : null;
  } catch {
    console.warn('[vite] CHAT_WEBHOOK_URL nie jest poprawnym adresem URL – proxy czatu wyłączone.');
    return null;
  }
}

export default defineConfig(({ mode, command }) => {
  // CHAT_WEBHOOK_URL czytamy z .env.local (plik nie trafia do gita). Proxy potrzebne tylko w trybie dev.
  const env = loadEnv(mode, process.cwd(), '');
  const webhook = command === 'serve' ? parseUrl(env.CHAT_WEBHOOK_URL) : null;

  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 3000,
      host: '0.0.0.0',
      // Lokalnie /api/chat trafia prosto do webhooka n8n (na produkcji obsługuje to funkcja netlify/functions/chat.ts na Netlify).
      proxy: webhook
        ? {
            '/api/chat': {
              target: webhook.origin,
              changeOrigin: true,
              rewrite: () => webhook.pathname,
            },
          }
        : undefined,
    },
  };
});
