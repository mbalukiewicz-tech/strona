// Funkcja Netlify: pośredniczy między czatem na stronie a webhookiem n8n.
// Dzięki temu adres webhooka nie jest widoczny w kodzie przeglądarki, a zapytania są wstępnie filtrowane.
// Adres webhooka n8n pochodzi wyłącznie ze zmiennej środowiskowej CHAT_WEBHOOK_URL
// (Netlify → Site configuration → Environment variables; lokalnie plik .env.local). Nie wpisuj go do kodu.

// Funkcja odpowiada pod tym samym adresem, którego używa czat na stronie.
export const config = { path: '/api/chat' };

const MAX_MESSAGE_LENGTH = 1000;
const RATE_LIMIT = 20; // wiadomości na IP…
const RATE_WINDOW_MS = 10 * 60 * 1000; // …w ciągu 10 minut

// Prosty limit w pamięci instancji – nie jest globalny, ale odcina oczywiste nadużycia.
// Twardy limit warto ustawić też po stronie n8n.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ error: 'Dozwolona tylko metoda POST' }, 405);
  }

  const ip =
    request.headers.get('x-nf-client-connection-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';
  if (isRateLimited(ip)) {
    return json({ output: 'Wysłano zbyt wiele wiadomości. Spróbuj ponownie za kilka minut.' }, 429);
  }

  let payload: { chatInput?: unknown; sessionId?: unknown };
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'Nieprawidłowe dane' }, 400);
  }

  const chatInput = typeof payload.chatInput === 'string' ? payload.chatInput.trim() : '';
  const sessionId = typeof payload.sessionId === 'string' ? payload.sessionId.slice(0, 64) : '';
  if (!chatInput || chatInput.length > MAX_MESSAGE_LENGTH || !sessionId) {
    return json({ error: 'Nieprawidłowe dane' }, 400);
  }

  const webhookUrl = process.env.CHAT_WEBHOOK_URL?.trim();
  if (!webhookUrl || !URL.canParse(webhookUrl)) {
    console.error('CHAT_WEBHOOK_URL nie jest ustawiony lub nie jest poprawnym adresem URL');
    return json({ output: 'Asystent jest chwilowo niedostępny. Zadzwoń lub napisz e-mail – odpowiem osobiście.' }, 503);
  }

  let upstream: Response;
  try {
    upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chatInput, sessionId }),
    });
  } catch (error) {
    console.error('Błąd połączenia z webhookiem n8n', error);
    return json({ error: 'Błąd asystenta' }, 502);
  }

  if (!upstream.ok) {
    return json({ error: 'Błąd asystenta' }, 502);
  }

  return new Response(await upstream.text(), {
    status: 200,
    headers: { 'Content-Type': upstream.headers.get('Content-Type') ?? 'application/json' },
  });
}
