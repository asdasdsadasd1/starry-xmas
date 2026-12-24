import { LIMIT, TTL, key, newId, json } from '../_lib/card.js';

/** 收下一张做好的贺卡（完整 HTML），存进 KV，返回可分享的编号 */
export async function onRequestPost({ request, env }) {
  if (!env.CARDS_KV) return json({ error: 'store-missing' }, 503);

  const declared = Number(request.headers.get('content-length'));
  if (declared > LIMIT) return json({ error: 'too-large' }, 413);

  const html = await request.text();
  if (html.length > LIMIT) return json({ error: 'too-large' }, 413);
  if (!/^\s*<!doctype html/i.test(html) || !html.includes('</html>')) {
    return json({ error: 'bad-request' }, 400);
  }

  const id = newId();
  try {
    await env.CARDS_KV.put(key(id), html, { expirationTtl: TTL });
  } catch (error) {
    console.error(error);
    return json({ error: 'store-failed' }, 500);
  }

  const origin = new URL(request.url).origin;
  return json({ id, url: `${origin}/s/${id}` }, 201);
}
