import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  // CHAT_WEBHOOK_URL czytamy z .env.local (plik nie trafia do gita).
  const env = loadEnv(mode, process.cwd(), '');
  const webhook = env.CHAT_WEBHOOK_URL ? new URL(env.CHAT_WEBHOOK_URL) : null;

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
