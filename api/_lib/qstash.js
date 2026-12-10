// Gemeinsame Helfer für die Push-Funktionen auf Vercel.
import { Client } from '@upstash/qstash';

export const qstash = () => new Client({
  token: process.env.QSTASH_TOKEN,
  ...(process.env.QSTASH_URL ? { baseUrl: process.env.QSTASH_URL } : {}),
});

export const ready = () => Boolean(
  process.env.QSTASH_TOKEN && process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY
);

// Adresse, an die QStash die fälligen Erinnerungen schickt.
export const sendUrl = (request) => {
  const base = process.env.PUBLIC_URL
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : new URL(request.url).origin);
  return `${base.replace(/\/$/, '')}/api/send`;
};

// Nur echte Push-Dienste der Browser zulassen.
const PUSH_HOSTS = [/\.push\.apple\.com$/, /(^|\.)fcm\.googleapis\.com$/, /\.push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/];
export function validSubscription(sub) {
  try {
    const u = new URL(sub?.endpoint);
    return u.protocol === 'https:' && PUSH_HOSTS.some((r) => r.test(u.hostname))
      && typeof sub.keys?.p256dh === 'string' && typeof sub.keys?.auth === 'string';
  } catch { return false; }
}

// Texte kürzen, damit niemand den Dienst mit riesigen Nachrichten füttert.
export const clean = (p = {}) => ({
  title: String(p.title || 'Plitsch').slice(0, 80),
  body: String(p.body || '').slice(0, 200),
  url: String(p.url || './').slice(0, 200),
  tag: String(p.tag || 'plitsch').slice(0, 40),
});

export const json = (data, status = 200) => Response.json(data, { status });
