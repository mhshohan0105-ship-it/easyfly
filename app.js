const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const store = require('./store'), views = require('./views');
const PUBLIC = path.join(__dirname, 'public');
const MIME = { '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const TYPES = ['umrah', 'visa', 'ticket', 'hotel', 'tour', 'work'];

const HEADERS = {
  'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' blob: data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
};
class Bad extends Error { constructor(msg, code = 400) { super(msg); this.code = code; } }
const send = (res, code, body, type = 'text/html; charset=utf-8', extra = {}) => { res.writeHead(code, { ...HEADERS, 'Content-Type': type, 'Cache-Control': 'no-cache', ...extra }); res.end(body); };
const json = (res, body, extra) => send(res, 200, JSON.stringify(body), 'application/json; charset=utf-8', { 'Cache-Control': 'no-store', ...extra });

function file(req, res, root, name, cache) {
  const full = path.join(root, path.basename(name)), type = MIME[path.extname(full).toLowerCase()];
  if (!type || !fs.existsSync(full)) return send(res, 404, 'Not found', 'text/plain');
  res.writeHead(200, { ...HEADERS, 'Content-Type': type, 'Cache-Control': cache, 'Content-Length': fs.statSync(full).size });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(full).pipe(res);
}
function body(req, limit) {
  return new Promise((ok, no) => {
    const parts = []; let size = 0;
    req.on('data', d => { size += d.length; if (size > limit) { no(new Bad('ফাইল বা লেখা অনেক বড়', 413)); req.pause(); } else parts.push(d); });
    req.on('end', () => ok(Buffer.concat(parts))); req.on('error', no);
  });
}

/* ---------- login throttling ---------- */
const tries = new Map(), notes = new Map();
const who = req => String(req.headers['x-forwarded-for'] || '').split(',').pop().trim() || req.socket.remoteAddress;
function throttle(req, map = tries, max = 8, minutes = 15) {
  const now = Date.now(); for (const [k, v] of map) if (v.until < now) map.delete(k);
  const e = map.get(who(req)) || { n: 0, until: now + minutes * 60e3 };
  if (e.n >= max) throw new Bad('অনেকবার ভুল হয়েছে। ১৫ মিনিট পর আবার চেষ্টা করুন।', 429);
  e.n++; map.set(who(req), e);
}

/* ---------- cleaning what the admin sends ---------- */
const str = (v, max) => String(v ?? '').replace(/\r/g, '').trim().slice(0, max);
const two = (v, max) => ({ en: str(v?.en, max), bn: str(v?.bn, max) });
const link = v => { const s = str(v, 600); if (s && !/^https:\/\/[^\s"'<>\\]+$/.test(s)) throw new Bad('লিংক https:// দিয়ে শুরু হতে হবে'); return s; };
const image = v => { const s = str(v, 600); return /^\/uploads\/[a-z0-9]+\.(jpg|png|webp)$/.test(s) ? s : link(s); };
function cleanPackage(b, list) {
  const title = two(b.title, 80);
  if (!title.en) throw new Bad('ইংরেজি নাম দিতে হবে');
  if (!TYPES.includes(b.type)) throw new Bad('ধরন বেছে নিন');
  const img = image(b.image); if (!img) throw new Bad('একটা ছবি দিন');
  let id = str(b.id, 80);
  if (!id) { const base = title.en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'package'; id = base; for (let i = 2; list.some(p => p.id === id); i++) id = base + '-' + i; }
  else if (!list.some(p => p.id === id)) throw new Bad('প্যাকেজটা আর নেই', 404);
  return { id, type: b.type, image: img, title, short: two(b.short, 120), desc: two(b.desc, 3000), includes: two(b.includes, 1500), badge: two(b.badge, 60), featured: !!b.featured && b.type !== 'work', visible: !!b.visible };
}
function cleanSettings(b) {
  const h = b.hero || {}, phone = str(b.phone, 30);
  if (!/\d{6}/.test(phone.replace(/\D/g, ''))) throw new Bad('ফোন নম্বর ঠিক নেই');
  const hero = { image: image(h.image), line1: two(h.line1, 60), line2: two(h.line2, 60), text: two(h.text, 240), button: two(h.button, 40) };
  if (!hero.image || !hero.line1.en) throw new Bad('হিরো ছবি আর লাইন দিতে হবে');
  return { hero, phone, whatsapp: str(b.whatsapp, 30), email: str(b.email, 120), facebook: link(b.facebook), messenger: link(b.messenger), address: two(b.address, 240), hours: two(b.hours, 80) };
}
function cleanAbout(b) {
  const a = { image: image(b.image), title: two(b.title, 60), text: two(b.text, 2000), points: two(b.points, 600) };
  if (!a.image || !a.title.en || !a.text.en) throw new Bad('ছবি, শিরোনাম আর ইংরেজি লেখা দিতে হবে');
  return a;
}
const kind = b => b.length > 12 && (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? 'jpg' : b.readUInt32BE(0) === 0x89504e47 ? 'png' : b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP' ? 'webp' : null);

/* ---------- feedback form on the site: saved for the admin, shown only after approval ---------- */
async function feedback(req, res) {
  if (req.headers['x-easyfly'] !== '1') throw new Bad('Not allowed', 405);
  let b; try { b = JSON.parse((await body(req, 2e4)).toString()) || {}; } catch (e) { if (e instanceof Bad) throw e; throw new Bad('Bad request'); }
  if (b.website) return json(res, { ok: true }); // hidden field that only bots fill in
  const f = { name: str(b.name, 60).replace(/\s+/g, ' '), rating: Number(b.rating), text: str(b.text, 1000) };
  if (!f.name || f.text.length < 3 || ![1, 2, 3, 4, 5].includes(f.rating)) throw new Bad('Bad request');
  throttle(req, notes, 6, 60); store.addFeedback(f); json(res, { ok: true });
}

/* ---------- admin API ---------- */
const cookie = (req, v, age) => `ef=${v}; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=${age}${/^(localhost|127\.0\.0\.1)(:|$)/.test(req.headers.host || '') ? '' : '; Secure'}`;
const session = req => (/(?:^|;\s*)ef=([^;]+)/.exec(req.headers.cookie || '') || [])[1];
async function api(req, res, action) {
  const inside = store.validSession(session(req));
  if (req.method === 'GET' && action === 'state') { if (!store.account()) store.setupCode(); return json(res, inside ? { ok: true, ...store.content(), feedback: store.feedback() } : { ok: false, setup: !store.account() }); }
  if (req.method !== 'POST' || req.headers['x-easyfly'] !== '1') throw new Bad('Not allowed', 405);
  if (action === 'upload') {
    if (!inside) throw new Bad('আবার লগইন করুন', 401);
    const buf = await body(req, 8e6), ext = kind(buf); if (!ext) throw new Bad('শুধু JPG, PNG বা WEBP ছবি দেওয়া যাবে');
    const name = Date.now().toString(36) + crypto.randomBytes(5).toString('hex') + '.' + ext;
    fs.writeFileSync(path.join(store.UPLOADS, name), buf); return json(res, { url: '/uploads/' + name });
  }
  let b; try { b = JSON.parse((await body(req, 2e5)).toString() || '{}') || {}; } catch (e) { if (e instanceof Bad) throw e; throw new Bad('Bad request'); }
  const newPw = v => { if (typeof v !== 'string' || v.length < 8 || v.length > 200) throw new Bad('পাসওয়ার্ড অন্তত ৮ অক্ষরের হতে হবে'); return v; };
  const enter = () => { tries.delete(who(req)); json(res, { ok: true }, { 'Set-Cookie': cookie(req, store.newSession(), 7 * 86400) }); };
  if (action === 'setup') { if (store.account()) throw new Bad('আগেই সেটআপ করা হয়েছে'); throttle(req); if (!store.same(str(b.code, 40), store.setupCode())) throw new Bad('সেটআপ কোড মেলেনি', 401); store.setPassword(newPw(b.password)); return enter(); }
  if (action === 'login') { throttle(req); if (!store.checkPassword(str(b.password, 200) && b.password)) throw new Bad('পাসওয়ার্ড ঠিক নেই', 401); return enter(); }
  if (action === 'logout') return json(res, { ok: true }, { 'Set-Cookie': cookie(req, '', 0) });
  if (!inside) throw new Bad('আবার লগইন করুন', 401);
  if (action === 'password') { throttle(req); if (!store.checkPassword(b.old)) throw new Bad('পুরোনো পাসওয়ার্ড ঠিক নেই', 400); store.setPassword(newPw(b.password)); return enter(); }

  if (action === 'feedback-show' || action === 'feedback-delete') {
    const all = store.feedback(), k = all.findIndex(f => f.id === b.id); if (k < 0) throw new Bad('পাওয়া যায়নি', 404);
    if (action === 'feedback-show') all[k].shown = !all[k].shown; else all.splice(k, 1);
    store.saveFeedback(all); return json(res, { ok: true, ...store.content(), feedback: all });
  }
  const data = store.content(), list = data.packages, i = list.findIndex(p => p.id === b.id);
  if (action === 'package') { const p = cleanPackage(b, list); if (b.id) list[i] = p; else list.unshift(p); }
  else if (action === 'settings') data.settings = { ...cleanSettings(b), about: data.settings.about };
  else if (action === 'about') data.settings.about = cleanAbout(b);
  else if (i < 0) throw new Bad('পাওয়া যায়নি', 404);
  else if (action === 'delete') list.splice(i, 1);
  else if (action === 'toggle' && b.field === 'featured' && list[i].type === 'work') throw new Bad('ওয়ার্ক ভিসা প্রথম স্ক্রিনে দেখানো হয় না');
  else if (action === 'toggle' && ['visible', 'featured'].includes(b.field)) list[i][b.field] = !list[i][b.field];
  else if (action === 'move') { const j = i + (b.up ? -1 : 1); if (list[j]) [list[i], list[j]] = [list[j], list[i]]; }
  else throw new Bad('Not found', 404);
  store.save(data); json(res, { ok: true, ...data, feedback: store.feedback() });
}

/* ---------- pages ---------- */
async function handle(req, res) {
  const url = new URL(req.url, 'http://x'), p = decodeURIComponent(url.pathname);
  if (p.startsWith('/admin/api/')) return api(req, res, p.slice(11));
  if (p === '/feedback' && req.method === 'POST') return feedback(req, res);
  if (req.method !== 'GET' && req.method !== 'HEAD') throw new Bad('Not allowed', 405);
  if (p.startsWith('/assets/')) return file(req, res, PUBLIC, p, 'public, max-age=31536000, immutable');
  if (p.startsWith('/uploads/')) return file(req, res, store.UPLOADS, p, 'public, max-age=31536000, immutable');
  if (p === '/admin' || p === '/admin/') return send(res, 200, views.admin(), undefined, { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
  const origin = 'https://' + (process.env.SITE_HOST || 'easyflybd.com'), data = store.content();
  if (p === '/robots.txt') return send(res, 200, `User-agent: *\nDisallow: /admin\nSitemap: ${origin}/sitemap.xml\n`, 'text/plain');
  const shown = data.packages.filter(x => x.visible);
  if (p === '/sitemap.xml') return send(res, 200, views.sitemap(origin, shown), 'application/xml');
  const m = /^(\/bn)?(?:\/|\/p\/([a-z0-9-]+)\/?)?$/.exec(p);
  const sub = /^(\/bn)?\/([a-z-]+)\/?$/.exec(p), said = store.feedback().filter(f => f.shown);
  if (sub && Object.hasOwn(views.PAGES, sub[2])) { const out = views.page({ lang: sub[1] ? 'bn' : 'en', origin, s: data.settings, list: shown, feedback: said.slice(0, 9) }, sub[2]); if (out) return send(res, 200, out); }
  if (m) {
    const lang = m[1] ? 'bn' : 'en', ctx = { lang, origin, s: data.settings, list: shown };
    // Links from the first version of the site looked like /?type=visa.
    const old = !m[2] && Object.keys(views.PAGES).find(k => views.PAGES[k] === url.searchParams.get('type')); if (old) return send(res, 301, '', undefined, { Location: `${m[1] || ''}/${old}` });
    if (!m[2]) return send(res, 200, views.home({ ...ctx, feedback: said }));
    const one = shown.find(x => x.id === m[2]); if (one) return send(res, 200, views.detail(ctx, one));
  }
  send(res, 404, views.missing({ lang: p.startsWith('/bn') ? 'bn' : 'en', origin, s: data.settings, list: shown }));
}
const server = http.createServer((req, res) => handle(req, res).catch(e => {
  const code = e instanceof Bad ? e.code : e instanceof URIError ? 400 : 500;
  if (code === 500) console.error(e);
  if (res.headersSent) return res.destroy();
  send(res, code, JSON.stringify({ error: code === 500 ? 'সার্ভারে সমস্যা হয়েছে' : e.message }), 'application/json; charset=utf-8');
}));
server.listen(process.env.PORT || 3000, () => console.log('Easy Fly is running on port ' + (process.env.PORT || 3000)));
