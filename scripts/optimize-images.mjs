// Generuje zoptymalizowane obrazy z oryginałów w assets-src/ do public/.
// Uruchom: npm run images
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'assets-src';
const OUT = 'public';
mkdirSync(OUT, { recursive: true });

// Zdjęcie w Hero – kilka szerokości do srcset, WebP + AVIF.
for (const w of [420, 640, 827]) {
  const img = sharp(`${SRC}/maciej-final.png`).resize({ width: w });
  await img.clone().webp({ quality: 80 }).toFile(`${OUT}/maciej-${w}.webp`);
  await img.clone().avif({ quality: 55 }).toFile(`${OUT}/maciej-${w}.avif`);
}

// Obraz do udostępnień (Open Graph) 1200×630.
const photo = await sharp(`${SRC}/maciej-final.png`).resize({ height: 600 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } })
  .composite([
    { input: photo, gravity: 'southeast' },
    {
      input: Buffer.from(`<svg width="640" height="630" xmlns="http://www.w3.org/2000/svg">
        <rect x="70" y="170" width="72" height="8" rx="4" fill="#ea580c"/>
        <text x="70" y="250" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="800" fill="#111827">Bądź numerem jeden</text>
        <text x="70" y="315" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="800" fill="#ea580c">w Mapach Google</text>
        <text x="70" y="390" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#4b5563">Profil Firmy w Google · SEO lokalne</text>
        <text x="70" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" fill="#111827">Maciej Balukiewicz · Olsztyn</text>
      </svg>`),
      left: 0,
      top: 0,
    },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(`${OUT}/og-image.jpg`);

// Ikony.
await sharp(`${SRC}/favicon.png`).resize(32, 32).png({ palette: true, compressionLevel: 9 }).toFile(`${OUT}/favicon-32.png`);
await sharp(`${SRC}/favicon.png`).resize(180, 180).png({ palette: true, compressionLevel: 9 }).toFile(`${OUT}/apple-touch-icon.png`);
await sharp(`${SRC}/favicon.png`).resize(192, 192).png({ palette: true, compressionLevel: 9 }).toFile(`${OUT}/icon-192.png`);
await sharp(`${SRC}/favicon.png`).resize(512, 512).png({ palette: true, compressionLevel: 9 }).toFile(`${OUT}/icon-512.png`);

console.log('Obrazy wygenerowane.');
