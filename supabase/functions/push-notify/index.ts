// 심쿵문법 → 원장님 폰·컴퓨터 웹 푸시 알림 (서버 안에서만 열쇠를 다뤄요)
// verify_jwt 꺼짐 — 대신 x-push-key 가 DB 안의 내부 열쇠와 같을 때만 동작해요.
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
const b64u = (buf: ArrayBuffer | Uint8Array) => {
  const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = ''; for (const c of u) s += String.fromCharCode(c);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const same = (a: string, b: string) => { if (!a || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

Deno.serve(async (req) => {
  try {
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: cfg } = await db.from('push_config').select('trigger_key, vapid_public, vapid_private').eq('id', 1).maybeSingle();
    if (!cfg || !same(req.headers.get('x-push-key') || '', cfg.trigger_key)) return json({ error: 'not allowed' }, 401);
    const body = await req.json().catch(() => ({}));
    let pub = cfg.vapid_public, priv = cfg.vapid_private;
    if (!pub || !priv) {
      const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
      const jwk = await crypto.subtle.exportKey('jwk', kp.privateKey) as JsonWebKey;
      const raw = new Uint8Array(65); raw[0] = 4;
      raw.set(Uint8Array.from(atob(String(jwk.x).replace(/-/g, '+').replace(/_/g, '/') + '=='.slice(0, (4 - String(jwk.x).length % 4) % 4)), c => c.charCodeAt(0)), 1);
      raw.set(Uint8Array.from(atob(String(jwk.y).replace(/-/g, '+').replace(/_/g, '/') + '=='.slice(0, (4 - String(jwk.y).length % 4) % 4)), c => c.charCodeAt(0)), 33);
      pub = b64u(raw); priv = String(jwk.d);
      const { error } = await db.from('push_config').update({ vapid_public: pub, vapid_private: priv }).eq('id', 1);
      if (error) return json({ error: error.message }, 500);
    }
    if (body.action === 'init') return json({ ok: true, public_ready: true });
    if (body.action !== 'send') return json({ error: 'unknown action' }, 400);
    webpush.setVapidDetails('https://melodious-brioche-156937.netlify.app', pub, priv);
    // student_id 가 있으면 그 아이 기기에만, 없으면 지금처럼 원장님 기기에만 보내요
    const sid = body.student_id, table = sid ? 'stu_push_subs' : 'push_subs';
    if (sid && !/^[0-9a-f-]{36}$/.test(String(sid))) return json({ error: 'bad student' }, 400);
    const q = db.from(table).select('endpoint, p256dh, auth'), { data: subs } = await (sid ? q.eq('student_id', sid) : q);
    const payload = JSON.stringify({ title: String(body.title || '심쿵문법').slice(0, 80), body: String(body.body || '').slice(0, 200), tag: String(body.tag || 'review'), url: String(body.url || './') });
    let sent = 0, gone = 0, failed = 0;
    await Promise.all((subs || []).map(async (s) => {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 3600, urgency: 'high' });
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) { gone++; await db.from(table).delete().eq('endpoint', s.endpoint); } else failed++;
      }
    }));
    return json({ ok: true, sent, gone, failed });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
