// Vizit kartı API — Cloudflare Worker + KV
// GET  /card/:id           -> public profile (no PIN data)
// POST /card/:id/verify    {pin}                -> {ok}
// PUT  /card/:id           {pin, newPin?, data} -> save (first save claims the card and sets the PIN)
// GET  /img/:key           -> image bytes
// PUT  /card/:id/page      {pin, newPin?, page} -> save the whole custom page (free-form JSON)
// POST /card/:id/reset     header X-Admin-Key   -> clears the PIN (owner rescue)

const ID_RE = /^[a-z0-9-]{1,32}$/i;
const PIN_RE = /^\d{4,8}$/;
const MAX_FAILS = 5, LOCK_SECONDS = 15 * 60;
const MAX_IMG = 1.5 * 1024 * 1024, MAX_WORKS = 12;
const FIELDS = ['ad','sahe','sirket','seher','status','haqqinda','reng','telefon','whatsapp','wa_mesaj','email','instagram','tiktok','portfolio','portfolio_ad','sayt','sayt_ad'];

const enc = new TextEncoder();
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

function cors(req, env) {
  const o = req.headers.get('Origin') || '';
  const ok = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const allow = ok.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o) ? o : ok[0] || '*';
  return { 'Access-Control-Allow-Origin': allow, 'Access-Control-Allow-Methods': 'GET,POST,PUT,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type,X-Admin-Key', 'Vary': 'Origin' };
}
const json = (req, env, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...cors(req, env) } });

async function hashPin(pin, saltB64) {
  const salt = saltB64 ? unb64(saltB64) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, key, 256);
  return { salt: b64(salt), hash: b64(bits) };
}
function sameStr(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

async function checkPin(env, id, rec, pin) {
  const failKey = `fail:${id}`;
  const fails = parseInt(await env.KV.get(failKey) || '0', 10);
  if (fails >= MAX_FAILS) return { ok: false, status: 429, error: 'Çox səhv cəhd. 15 dəqiqə sonra yenidən yoxla.' };
  if (!PIN_RE.test(String(pin || ''))) return { ok: false, status: 403, error: 'Kod yanlışdır.' };
  const h = await hashPin(String(pin), rec.pin.salt);
  if (!sameStr(h.hash, rec.pin.hash)) {
    await env.KV.put(failKey, String(fails + 1), { expirationTtl: LOCK_SECONDS });
    const left = MAX_FAILS - fails - 1;
    return { ok: false, status: 403, error: left > 0 ? `Kod yanlışdır. ${left} cəhd qaldı.` : 'Çox səhv cəhd. 15 dəqiqə sonra yenidən yoxla.' };
  }
  await env.KV.delete(failKey);
  return { ok: true };
}

const clean = (v, n = 300) => String(v ?? '').slice(0, n).trim();
const cleanUrl = v => { const s = clean(v, 500); return /^https?:\/\//i.test(s) ? s : ''; };

async function storeImage(env, id, dataUrl) {
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl || '');
  if (!m) return null;
  const bytes = unb64(m[2]);
  if (bytes.length > MAX_IMG) throw new Error('Şəkil çox böyükdür.');
  const key = `${id}-${crypto.randomUUID().slice(0, 12)}.${m[1] === 'jpeg' ? 'jpg' : m[1]}`;
  await env.KV.put(`img:${key}`, bytes, { metadata: { type: `image/${m[1]}` } });
  return key;
}
const imgKeyOf = (u, id) => { const m = /\/img\/([a-z0-9-]+\.(?:jpg|png|webp))$/i.exec(u || ''); return m && m[1].startsWith(id + '-') ? m[1] : null; };

async function sanitize(env, id, d, base) {
  const out = {};
  for (const k of FIELDS) out[k] = clean(d[k], k === 'haqqinda' ? 600 : 300);
  out.portfolio = cleanUrl(d.portfolio); out.sayt = cleanUrl(d.sayt);
  if (!/^#[0-9a-f]{6}$/i.test(out.reng)) out.reng = '#c8a45c';
  out.xidmetler = (Array.isArray(d.xidmetler) ? d.xidmetler : []).map(x => clean(x, 80)).filter(Boolean).slice(0, 12);
  out.sosial = (Array.isArray(d.sosial) ? d.sosial : []).map(s => ({ ad: clean(s.ad, 40), url: cleanUrl(s.url) })).filter(s => s.url).slice(0, 12);
  out.statistika = (Array.isArray(d.statistika) ? d.statistika : []).map(s => ({ reqem: clean(s.reqem, 12), ad: clean(s.ad, 24) })).filter(s => s.reqem).slice(0, 3);
  const img = async v => {
    if (typeof v !== 'string' || !v) return '';
    if (v.startsWith('data:')) { const k = await storeImage(env, id, v); return k ? `${base}/img/${k}` : ''; }
    return imgKeyOf(v, id) ? v : '';
  };
  out.foto = await img(d.foto);
  out.isler = [];
  for (const w of (Array.isArray(d.isler) ? d.isler : []).slice(0, MAX_WORKS)) {
    const s = await img(w.sekil);
    if (s) out.isler.push({ sekil: s, basliq: clean(w.basliq, 80), link: cleanUrl(w.link) });
  }
  return out;
}

// Sərbəst səhifə məzmunu: mətn, siyahı və şəkillər (data: şəkillər KV-yə yazılır)
const MAX_PAGE = 80 * 1024;
async function cleanPage(env, id, v, base, st = { n: 0, img: 0 }, depth = 0) {
  if (depth > 4 || ++st.n > 1500) throw new Error('Məlumat çox böyükdür.');
  if (typeof v === 'string') {
    if (v.startsWith('data:')) {
      if (++st.img > 20) throw new Error('Bir dəfəyə ən çox 20 yeni şəkil olar.');
      const k = await storeImage(env, id, v); if (!k) throw new Error('Şəkil formatı uyğun deyil.');
      return `${base}/img/${k}`;
    }
    return v.slice(0, 3000);
  }
  if (Array.isArray(v)) { const o = []; for (const x of v.slice(0, 60)) o.push(await cleanPage(env, id, x, base, st, depth + 1)); return o; }
  if (v && typeof v === 'object') { const o = {}; for (const k of Object.keys(v).slice(0, 80)) if (/^[a-z][a-z0-9_]{0,24}$/i.test(k)) o[k] = await cleanPage(env, id, v[k], base, st, depth + 1); return o; }
  return '';
}
const pageImgs = (v, id, out = new Set()) => { if (typeof v === 'string') { const k = imgKeyOf(v, id); if (k) out.add(k); } else if (v && typeof v === 'object') Object.values(v).forEach(x => pageImgs(x, id, out)); return out; };

async function dropUnused(env, id, before, after) {
  const keys = p => new Set([p?.foto, ...(p?.isler || []).map(w => w.sekil)].map(u => imgKeyOf(u, id)).filter(Boolean));
  const keep = keys(after);
  for (const k of keys(before)) if (!keep.has(k)) await env.KV.delete(`img:${k}`);
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req, env) });
    const url = new URL(req.url);
    const base = url.origin;
    const p = url.pathname.split('/').filter(Boolean);
    try {
      if (p[0] === 'img' && p[1] && req.method === 'GET') {
        const { value, metadata } = await env.KV.getWithMetadata(`img:${p[1]}`, 'arrayBuffer');
        if (!value) return new Response('Not found', { status: 404, headers: cors(req, env) });
        return new Response(value, { headers: { 'Content-Type': metadata?.type || 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable', ...cors(req, env) } });
      }
      if (p[0] !== 'card' || !p[1] || !ID_RE.test(p[1])) return json(req, env, { error: 'Not found' }, 404);
      const id = p[1].toLowerCase();
      const rec = await env.KV.get(`card:${id}`, 'json');

      if (p.length === 2 && req.method === 'GET') {
        return json(req, env, rec && rec.pin ? { claimed: true, data: rec.data || null, page: rec.page || null } : { claimed: false, data: rec?.data || null });
      }
      if (p[2] === 'verify' && req.method === 'POST') {
        if (!rec || !rec.pin) return json(req, env, { ok: true, claimed: false });
        const { pin } = await req.json();
        const r = await checkPin(env, id, rec, pin);
        return json(req, env, r.ok ? { ok: true, claimed: true } : { ok: false, error: r.error }, r.ok ? 200 : r.status);
      }
      if (p[2] === 'reset' && req.method === 'POST') {
        const k = req.headers.get('X-Admin-Key') || '';
        if (!env.ADMIN_KEY || !sameStr(k, env.ADMIN_KEY)) return json(req, env, { error: 'Forbidden' }, 403);
        if (rec) { delete rec.pin; await env.KV.put(`card:${id}`, JSON.stringify(rec)); }
        await env.KV.delete(`fail:${id}`);
        return json(req, env, { ok: true });
      }
      if (p[2] === 'page' && req.method === 'PUT') {
        const body = await req.json();
        let pin = rec?.pin;
        if (pin) { const r = await checkPin(env, id, rec, body.pin); if (!r.ok) return json(req, env, { error: r.error }, r.status); }
        if (body.newPin || !pin) {
          if (!PIN_RE.test(String(body.newPin || ''))) return json(req, env, { error: 'Kod 4–8 rəqəmdən ibarət olmalıdır.' }, 400);
          pin = await hashPin(String(body.newPin));
        }
        if (!body.page || typeof body.page !== 'object' || Array.isArray(body.page)) return json(req, env, { error: 'Məlumat yoxdur.' }, 400);
        const page = await cleanPage(env, id, body.page, base);
        const out = JSON.stringify({ ...rec, pin, page, updated: Date.now() });
        if (out.length > MAX_PAGE) return json(req, env, { error: 'Mətn çox uzundur.' }, 400);
        await env.KV.put(`card:${id}`, out);
        const keep = pageImgs(page, id);
        for (const k of pageImgs(rec?.page, id)) if (!keep.has(k)) await env.KV.delete(`img:${k}`);
        return json(req, env, { ok: true, page });
      }
      if (p.length === 2 && req.method === 'PUT') {
        const body = await req.json();
        let pin = rec?.pin;
        if (pin) {
          const r = await checkPin(env, id, rec, body.pin);
          if (!r.ok) return json(req, env, { error: r.error }, r.status);
        }
        if (body.newPin || !pin) {
          if (!PIN_RE.test(String(body.newPin || ''))) return json(req, env, { error: 'Kod 4–8 rəqəmdən ibarət olmalıdır.' }, 400);
          pin = await hashPin(String(body.newPin));
        }
        const data = await sanitize(env, id, body.data || {}, base);
        await env.KV.put(`card:${id}`, JSON.stringify({ pin, data, page: rec?.page, updated: Date.now() }));
        await dropUnused(env, id, rec?.data, data);
        return json(req, env, { ok: true, data });
      }
      return json(req, env, { error: 'Not found' }, 404);
    } catch (e) {
      return json(req, env, { error: e.message || 'Xəta baş verdi' }, 400);
    }
  }
};
