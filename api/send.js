// Wird von QStash aufgerufen, wenn eine Erinnerung fällig ist, und schickt die Push-Nachricht.
import webpush from 'web-push';
import { Receiver } from '@upstash/qstash';
import { qstash, sendUrl, validSubscription, clean, json } from './_lib/qstash.js';

export async function POST(request) {
  const body = await request.text();
  const receiver = new Receiver({
    currentSigningKey: process.env.QSTASH_CURRENT_SIGNING_KEY,
    nextSigningKey: process.env.QSTASH_NEXT_SIGNING_KEY,
  });
  try {
    const ok = await receiver.verify({ signature: request.headers.get('upstash-signature') || '', body, url: sendUrl(request) });
    if (!ok) return json({ error: 'bad_signature' }, 401);
  } catch { return json({ error: 'bad_signature' }, 401); }

  let data;
  try { data = JSON.parse(body); } catch { return json({ error: 'bad_json' }, 400); }
  if (!validSubscription(data?.subscription)) return json({ error: 'bad_subscription' }, 400);

  webpush.setVapidDetails(process.env.VAPID_SUBJECT || 'mailto:plitsch@example.com', process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
  try {
    await webpush.sendNotification(data.subscription, JSON.stringify(clean(data.payload)), { TTL: 3600, urgency: 'normal' });
    return json({ sent: true });
  } catch (err) {
    // Abo existiert nicht mehr: tägliche Erinnerung aufräumen, statt ewig weiterzusenden.
    if (err?.statusCode === 404 || err?.statusCode === 410) {
      const scheduleId = request.headers.get('upstash-schedule-id');
      if (scheduleId) { try { await qstash().schedules.delete(scheduleId); } catch { /* egal */ } }
      return json({ gone: true });
    }
    return json({ error: 'push_failed' }, 502);
  }
}
