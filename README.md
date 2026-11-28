# Maciej Balukiewicz – SEO lokalne i Profil Firmy w Google

Strona-wizytówka (one-page) usług optymalizacji Profilu Firmy w Google.
Hosting: Netlify – https://balukiewicz.netlify.app/

## Technologie

- React 19 + TypeScript, Vite 8
- Tailwind CSS 4 (kompilowany lokalnie przez `@tailwindcss/vite`) + `tw-animate-css`
- Font Inter hostowany lokalnie (`@fontsource-variable/inter`) – bez Google Fonts
- Prerender: `npm run build` wstawia gotowy HTML do `dist/index.html` (lepsze SEO i szybsze pierwsze wyświetlenie)
- Funkcja Netlify `netlify/functions/chat.ts` (adres `/api/chat`) – pośredniczy w rozmowie z asystentem AI (n8n)

## Uruchomienie

Wymagany Node.js 20.19+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # typecheck + build + prerender do dist/
npm run preview    # podgląd zbudowanej wersji
npm run images     # regeneruje obrazy z assets-src/ do public/
```

## Konfiguracja na Netlify

Ustawienia builda są w `netlify.toml` (`npm run build`, katalog `dist`, Node 22).
W **Site configuration → Environment variables** ustaw:

| Zmienna            | Opis                                                        |
| ------------------ | ----------------------------------------------------------- |
| `CHAT_WEBHOOK_URL` | Adres webhooka n8n asystenta AI – **wymagany**, bez niego czat odpowiada komunikatem o niedostępności |

Lokalnie tę samą zmienną wpisz do pliku `.env.local` (nie trafia do repozytorium).

## Struktura

- `components/` – sekcje strony
- `components/consent.ts` – stan zgody na cookies (mapa Google ładuje się dopiero po zgodzie lub kliknięciu)
- `assets-src/` – oryginały zdjęć; zoptymalizowane wersje generuje `scripts/optimize-images.mjs`
- `public/` – pliki statyczne (robots.txt, sitemap.xml, manifest, obrazy)
- Dane strukturalne (JSON-LD) – `index.html` (firma, osoba) i `components/FAQ.tsx` (FAQPage)
