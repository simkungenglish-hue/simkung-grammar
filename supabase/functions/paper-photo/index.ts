// 심쿵채점: 원장님 PC의 클로드가 채점할 사진을 꺼내는 곳. paper_ai_take()가 준 일회용 열쇠로만, 30분 동안만 열려요.
// verify_jwt 꺼짐. 열쇠가 없거나 채점이 끝나면 404.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

Deno.serve(async (req) => {
  const u = new URL(req.url), k = u.searchParams.get('k') || '', n = Number(u.searchParams.get('n')), no = () => new Response('not found', { status: 404 });
  if (req.method !== 'GET' || !/^[0-9a-f-]{36}$/.test(k) || ![0, 1, 2, 3].includes(n)) return no();
  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data } = await db.from('paper_subs').select('photos').eq('ai_key', k).eq('ai', 'busy').gt('ai_at', new Date(Date.now() - 30 * 60000).toISOString()).maybeSingle();
  const p = data?.photos?.[n]?.p; if (!p) return no();
  const f = await db.storage.from('paper').download(p); if (f.error || !f.data) return no();
  return new Response(f.data, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'no-store' } });
});
