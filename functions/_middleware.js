// Basic認証(確認用公開)。ID・パスワードは環境変数 BASIC_USER / BASIC_PASS から読む。
// どちらかが未設定のときは、誤って公開されないように全アクセスを503で拒否する。
const enc = new TextEncoder();
const hash = (v) => crypto.subtle.digest('SHA-256', enc.encode(v));
const deny = (status, body, extra = {}) =>
  new Response(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', ...extra },
  });

export async function onRequest({ request, env, next }) {
  if (!env.BASIC_USER || !env.BASIC_PASS) return deny(503, 'Not configured');

  let given = '';
  const m = /^Basic\s+(.+)$/i.exec(request.headers.get('Authorization') || '');
  if (m) {
    try {
      given = new TextDecoder().decode(Uint8Array.from(atob(m[1]), (c) => c.charCodeAt(0)));
    } catch {
      // 不正な値は認証失敗として扱う
    }
  }
  // 長さをそろえて一定時間で比較するため、ハッシュ同士を比べる
  const [a, b] = await Promise.all([hash(given), hash(`${env.BASIC_USER}:${env.BASIC_PASS}`)]);
  if (!crypto.subtle.timingSafeEqual(a, b)) {
    return deny(401, 'Unauthorized', {
      'WWW-Authenticate': 'Basic realm="Lextim Preview", charset="UTF-8"',
    });
  }

  // _headers は Functions が生成した応答には適用されないため、noindex はここでも付ける
  const asset = await next();
  const res = new Response(asset.body, asset);
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return res;
}
