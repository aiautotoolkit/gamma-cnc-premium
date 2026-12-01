import { Resend } from 'resend';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().max(120).optional().default(''),
  email: z.email().max(160),
  phone: z.string().trim().max(40).optional().default(''),
  service: z.enum(['tornitura', 'fresatura', 'saldatura', 'rivendita', 'candidatura', 'generale']),
  message: z.string().trim().min(10).max(4000),
  privacy: z.literal('true'),
  website: z.string().max(0).optional().default(''),
  startedAt: z.coerce.number().int().positive(),
  turnstileToken: z.string().optional().default(''),
});

type RateEntry = { count: number; resetAt: number };
const rateLimitStore = new Map<string, RateEntry>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

function isRateLimited(key: string) {
  const now = Date.now();
  const current = rateLimitStore.get(key);
  if (!current || current.resetAt < now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > RATE_MAX;
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
  });
  const result = await response.json() as { success?: boolean };
  return Boolean(result.success);
}

export async function POST(request: Request) {
  const ip = request.headers.get('cf-connecting-ip')
    ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    ?? 'local';

  if (isRateLimited(ip)) {
    return Response.json({ message: 'Troppe richieste ravvicinate. Riprova tra qualche minuto.' }, { status: 429 });
  }

  const formData = await request.formData();
  const raw = Object.fromEntries(formData.entries());

  if (typeof raw.website === 'string' && raw.website.length > 0) {
    return Response.json({ message: 'Richiesta ricevuta.' });
  }

  const parsed = contactSchema.safeParse({
    ...raw,
    turnstileToken: raw['cf-turnstile-response'] ?? '',
  });

  if (!parsed.success) {
    return Response.json({ message: 'Controlla i campi obbligatori e riprova.' }, { status: 400 });
  }

  const elapsed = Date.now() - parsed.data.startedAt;
  if (elapsed < 1500 || elapsed > 24 * 60 * 60 * 1000) {
    return Response.json({ message: 'Invio non valido. Ricarica la pagina e riprova.' }, { status: 400 });
  }

  if (!(await verifyTurnstile(parsed.data.turnstileToken, ip))) {
    return Response.json({ message: 'Verifica anti-spam non riuscita. Riprova.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV === 'production') {
      return Response.json({ message: 'Il servizio email non è ancora configurato. Scrivi direttamente a gammacncsrl@gmail.com.' }, { status: 503 });
    }
    return Response.json({
      message: 'Modulo verificato in modalità locale. Configura Resend per attivare l’invio reale.',
    });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: parsed.data.email,
    subject: `[Gamma CNC] ${parsed.data.service} — ${parsed.data.name}`,
    text: [
      `Nome: ${parsed.data.name}`,
      `Azienda: ${parsed.data.company || '—'}`,
      `Email: ${parsed.data.email}`,
      `Telefono: ${parsed.data.phone || '—'}`,
      `Oggetto: ${parsed.data.service}`,
      '',
      parsed.data.message,
    ].join('\n'),
  });

  if (error) {
    return Response.json({ message: 'Invio non riuscito. Riprova o contattaci via email.' }, { status: 502 });
  }

  return Response.json({ message: 'Messaggio inviato. Ti risponderemo al più presto.' });
}
