import { ID, json, key } from '../_lib/card.js';

const GONE =
  '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>这张贺卡已过期</title><body style="font:16px/1.8 system-ui,sans-serif;background:#0b0a14;color:#f5e6ef;' +
  'display:grid;place-items:center;height:100vh;margin:0;text-align:center">' +
  '<div><p style="font-size:22px;margin:0 0 .6em">这张贺卡已经过期</p>' +
  '<p style="color:#b9a6b3;margin:0">分享链接 30 天内有效，请让发信人重新发一条。</p></div></body>';

/** 按编号取回贺卡，30 天后自动失效 */
export async function onRequestGet({ params, env }) {
  if (!ID.test(params.id)) return json({ error: 'not-found' }, 404);
  if (!env.CARDS_KV) return json({ error: 'store-missing' }, 503);

  let html;
  try {
    html = await env.CARDS_KV.get(key(params.id));
  } catch (error) {
    console.error(error);
    return json({ error: 'server-error' }, 500);
  }
  if (!html) {
    return new Response(GONE, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } });
  }

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=3600',
      'x-robots-tag': 'noindex',
    },
  });
}
