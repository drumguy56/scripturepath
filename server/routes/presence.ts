import { Hono } from 'hono';
import { getActor, requireActor } from '../lib/auth';
import { client } from '../db';

// The browser pings this about once a minute while the app is open. Anyone seen in the last few
// minutes counts as "reading now" (see countLiveUsers in lib/svc.ts).
export const presence = new Hono();
presence.use('*', requireActor);

presence.post('/ping', async (c) => {
  const actor = getActor(c);
  await client`
    insert into presence (user_id, last_seen) values (${actor.id}, now())
    on conflict (user_id) do update set last_seen = now()`;
  return c.json({ ok: true });
});
