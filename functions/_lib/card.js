/** 分享卡片的公共工具：编号、大小上限、键名 */
export const LIMIT = 24 * 1024 * 1024; // KV 单值上限 25 MB，留 1 MB 余量
export const TTL = 30 * 24 * 60 * 60; // 30 天
export const ID = /^[A-Za-z0-9]{12}$/;
export const key = (id) => `cards/${id}.html`;

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export function newId() {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('');
}

export const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
