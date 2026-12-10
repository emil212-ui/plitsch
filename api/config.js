// Liefert den öffentlichen VAPID-Schlüssel und ob der Push-Dienst eingerichtet ist.
import { ready, json } from './_lib/qstash.js';

export function GET() {
  return json({ ready: ready(), publicKey: process.env.VAPID_PUBLIC_KEY || null });
}
