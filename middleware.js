// pre-launch site lock (vercel routing middleware, runs before every page)
//
// turn it on:  vercel > project > settings > environment variables
//   SITE_LOCK_ENABLED = true
//   SITE_PASSWORD     = whatever you want
// then redeploy. turn it off: set SITE_LOCK_ENABLED to false (or delete it) and redeploy.
//
// while locked, every page answers with the /lock page and a 503 "back soon" status,
// so google keeps the real pages in its index instead of replacing them with the lock page.
// entering the password sets a 30-day cookie and the whole site works normally.
import { next } from '@vercel/functions';

export const config = {
  // never runs for the lock page itself or the files it needs
  matcher: ['/((?!lock|_vercel/|_astro/|fonts/|og/|img/char-|brand/cursor|favicon|robots\\.txt).*)'],
};

const COOKIE = 'blair_access';
const MAX_TRIES = 6;            // wrong passwords per ip...
const WINDOW = 10 * 60 * 1000;  // ...per 10 minutes (best effort, per server instance)
const tries = new Map();

const on = () => String(process.env.SITE_LOCK_ENABLED || '').trim().toLowerCase() === 'true';
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const same = (a, b) => { if (a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; };
const cookie = (req, name) => (req.headers.get('cookie') || '').split(/;\s*/).map((c) => c.split('=')).find(([k]) => k === name)?.slice(1).join('=');
const ipOf = (req) => (req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim();
const json = (body, status, extra = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...extra } });
// link preview bots get a normal 200 so previews show; google and everything else still get the 503
const PREVIEW_BOT = /facebookexternalhit|facebot|meta-externalagent|twitterbot|slackbot|linkedinbot|whatsapp|discordbot|telegrambot|pinterest|snapchat|redditbot|skypeuripreview|iframely|embedly|applebot/i;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let lockHtml = '';
async function lockPage(url) {
  if (!lockHtml) {
    try { const r = await fetch(new URL('/lock', url)); if (r.ok) lockHtml = await r.text(); } catch {}
  }
  return lockHtml || '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>brb, rebranding</title><body style="font-family:system-ui;text-align:center;padding:20vh 6vw"><h1>brb, rebranding.</h1><p>back january 1st.</p></body>';
}

export default async function middleware(req) {
  const url = new URL(req.url);

  // quick check that the lock code is deployed (says nothing secret)
  if (url.pathname === '/__lock-status') return json({ middleware: true, locked: on() }, 200);

  if (!on()) return next();

  const pw = String(process.env.SITE_PASSWORD || '');
  const token = pw ? await sha('blair-lock:' + pw) : '';

  if (url.pathname === '/__unlock') {
    if (req.method !== 'POST') return json({ ok: false }, 405);
    const ip = ipOf(req), now = Date.now();
    const t = tries.get(ip);
    if (t && now - t.at < WINDOW && t.n >= MAX_TRIES) return json({ ok: false }, 429, { 'retry-after': '600' });
    let given = '';
    try { given = String((await req.json()).password || ''); } catch {}
    if (token && given && same(await sha('blair-lock:' + given), token)) {
      tries.delete(ip);
      return json({ ok: true }, 200, { 'set-cookie': `${COOKIE}=${token}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax` });
    }
    tries.set(ip, t && now - t.at < WINDOW ? { at: t.at, n: t.n + 1 } : { at: now, n: 1 });
    await wait(700);
    return json({ ok: false }, 401);
  }

  const have = cookie(req, COOKIE);
  if (token && have && same(have, token)) return next();

  return new Response(await lockPage(url), {
    status: PREVIEW_BOT.test(req.headers.get('user-agent') || '') ? 200 : 503,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store, max-age=0',
      'retry-after': '86400',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}
