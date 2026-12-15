// Prince Repuestos: sirve la web y traduce los pedidos a códigos de Selvir.
// La clave (CLAVE) y el PIN de Tico son secretos de Cloudflare: NUNCA escribirlos acá,
// porque este repositorio es público.
const A = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ', B = 10, M = (1 << B) - 1, ROUNDS = 6, LIMIT = 1000000;
const te = new TextEncoder();

async function F(key, i, r) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(key + ':' + i + ':' + r)));
  return ((h[0] << 24 | h[1] << 16 | h[2] << 8 | h[3]) >>> 0) & M;
}
async function unperm(key, n) {
  let L = n >> B, R = n & M;
  for (let i = ROUNDS - 1; i >= 0; i--) { const nL = R ^ await F(key, i, L); R = L; L = nL; }
  return (L << B) | R;
}
async function decode(key, s) {
  let n = 0;
  for (const c of s) { const k = A.indexOf(c); if (k < 0) return null; n = n * 34 + k; }
  n = await unperm(key, n);
  while (n >= LIMIT) n = await unperm(key, n);
  return String(n);
}
function same(a, b) {
  const x = te.encode(a), y = te.encode(b);
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) d |= (x[i] || 0) ^ (y[i] || 0);
  return d === 0;
}
const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/selvir') {
      if (request.method !== 'POST') return json({ error: 'método' }, 405);
      if (!env.CLAVE || !env.PIN) return json({ error: 'falta-config' }, 500);
      let body;
      try { body = await request.json(); } catch { return json({ error: 'datos' }, 400); }
      if (typeof body.pin !== 'string' || !same(body.pin.trim(), String(env.PIN))) {
        await new Promise(r => setTimeout(r, 1500));
        return json({ error: 'pin' }, 401);
      }
      const codes = Array.isArray(body.codes) ? body.codes.slice(0, 300) : [];
      const out = {};
      for (const c of codes) {
        const m = /^PR-([0-9A-Z]{4})$/.exec(String(c).toUpperCase());
        if (m) out[m[0]] = await decode(env.CLAVE, m[1]);
      }
      return json({ codes: out });
    }
    return env.ASSETS.fetch(request);
  }
};
