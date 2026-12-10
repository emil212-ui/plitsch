// Löscht geplante Erinnerungen wieder.
// POST { messageIds: [...], scheduleIds: [...] }
import { qstash, ready, json } from './_lib/qstash.js';

export async function POST(request) {
  if (!ready()) return json({ error: 'not_configured' }, 503);
  let data;
  try { data = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const client = qstash();
  let done = 0;
  for (const id of (data?.messageIds || []).slice(0, 20)) {
    try { await client.messages.delete(String(id)); done++; } catch { /* schon zugestellt */ }
  }
  for (const id of (data?.scheduleIds || []).slice(0, 20)) {
    try { await client.schedules.delete(String(id)); done++; } catch { /* schon weg */ }
  }
  return json({ cancelled: done });
}
