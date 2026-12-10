// Legt Erinnerungen bei QStash an.
// POST { subscription, tz, routines: [{ id, time: "07:30", title, body, url }], remove: [scheduleIds] }
//   -> tägliche Erinnerungen (Cron in der Zeitzone des Geräts), alte werden vorher gelöscht
// POST { subscription, once: { delaySec, title, body, url, tag } }
//   -> einmalige Erinnerung, z. B. Schublade oder Fokus-Ende
import { qstash, ready, sendUrl, validSubscription, clean, json } from './_lib/qstash.js';

const TIME = /^([01]?\d|2[0-3]):([0-5]\d)$/;

export async function POST(request) {
  if (!ready()) return json({ error: 'not_configured' }, 503);
  let data;
  try { data = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const { subscription, tz = 'Europe/Berlin', routines, remove, once } = data || {};
  if (!validSubscription(subscription)) return json({ error: 'bad_subscription' }, 400);
  if (!/^[A-Za-z_]+(\/[A-Za-z_+-]+)*$/.test(tz)) return json({ error: 'bad_tz' }, 400);

  const client = qstash();
  const destination = sendUrl(request);

  if (once) {
    const delay = Math.max(5, Math.min(86400, Math.round(Number(once.delaySec) || 0)));
    const res = await client.publishJSON({ url: destination, delay, retries: 2, body: { subscription, payload: clean(once) } });
    return json({ messageId: res.messageId });
  }

  for (const id of (Array.isArray(remove) ? remove.slice(0, 20) : [])) {
    try { await client.schedules.delete(String(id)); } catch { /* schon weg */ }
  }

  const created = [];
  for (const r of (Array.isArray(routines) ? routines.slice(0, 10) : [])) {
    const m = TIME.exec(String(r.time || ''));
    if (!m) continue;
    const res = await client.schedules.create({
      destination,
      cron: `CRON_TZ=${tz} ${Number(m[2])} ${Number(m[1])} * * *`,
      body: JSON.stringify({ subscription, payload: clean(r) }),
      headers: { 'Content-Type': 'application/json' },
      retries: 2,
    });
    created.push({ id: String(r.id || ''), scheduleId: res.scheduleId });
  }
  return json({ schedules: created });
}
