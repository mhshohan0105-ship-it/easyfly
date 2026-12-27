// Runs the real server on a temporary data folder. Use: node test.js
const fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process'), assert = require('assert');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'easyfly-')), port = 3977, base = 'http://127.0.0.1:' + port;
const srv = spawn(process.execPath, [path.join(__dirname, 'app.js')], { env: { ...process.env, DATA_DIR: dir, PORT: port }, stdio: 'inherit' });
let cookie = '';
const get = p => fetch(base + p, { headers: { cookie }, redirect: 'manual' });
async function post(a, b, h = {}) { const r = await fetch(base + '/admin/api/' + a, { method: 'POST', headers: { 'X-EasyFly': '1', cookie, ...h }, body: b instanceof Uint8Array ? b : JSON.stringify(b) }); const c = r.headers.get('set-cookie'); if (c) cookie = c.split(';')[0]; return { status: r.status, ...(await r.json()) }; }
const pw = 'test-' + Math.random().toString(36).slice(2), T = (en, bn = '') => ({ en, bn });
(async () => {
  for (let i = 0; i < 50; i++) { try { await get('/robots.txt'); break; } catch { await new Promise(r => setTimeout(r, 100)); } }
  for (const p of ['/', '/bn', '/bn/', '/p/umrah', '/bn/p/japan', '/sitemap.xml', '/admin']) assert.equal((await get(p)).status, 200, p);
  for (const p of ['/nope', '/p/nope', '/data/secret', '/assets/..%2fapp.js', '/uploads/..%2fsecret', '/uploads/%2e%2e%2fadmin.json']) assert.equal((await get(p)).status, 404, p);
  assert.equal((await get('/%zz')).status, 400);
  assert.equal((await post('package', { title: T('x') })).status, 401);
  assert.equal((await post('upload', new Uint8Array(20))).status, 401);
  const h = await (await get('/')).text(); const want = ['umrah', 'visa', 'air-tickets', 'hotel-booking', 'tours', 'work-visa', 'about', 'feedback', 'contact'];
  const seen = new Set(['/', '/bn']), todo = [...seen]; // follow every link on the site
  while (todo.length) { const u = todo.pop(), x = await get(u), text = await x.text(); assert.equal(x.status, 200, u); assert(!text.includes('undefined'), u); assert.equal(text.split('<h1').length, 2, u);
    for (const [, l] of text.matchAll(/href="(\/[^"#?]*)/g)) if (!l.startsWith('/assets/') && !seen.has(l)) { seen.add(l); todo.push(l); } }
  for (const w of want) for (const l of ['/', '/bn/']) assert(seen.has(l + w), l + w);
  assert(!h.includes('data-feedback') && !h.includes('href="#contact"'), 'home stays short'); const moved = await get('/bn?type=visa'); assert.equal(moved.status, 301); assert.equal(moved.headers.get('location'), '/bn/visa');
  const say = (b, hd = { 'X-EasyFly': '1' }) => fetch(base + '/feedback', { method: 'POST', headers: hd, body: JSON.stringify(b) }).then(r => r.status), note = { name: 'Rima <i>', rating: '5', text: 'Good <script>x</script> trip' };
  assert.equal(await say(note, {}), 405, 'feedback needs header'); assert.equal(await say({ ...note, rating: 9 }), 400); assert.equal(await say({ ...note, text: '' }), 400);
  assert.equal(await say({ ...note, website: 'spam' }), 200); assert.equal(await say(note), 200);
  assert(!(await (await get('/')).text()).includes('Rima'), 'waits for approval'); assert.equal((await post('feedback-show', { id: 'x' })).status, 401);
  assert.equal((await get('/bn/p/work-visa')).status, 200); assert(!(await (await get('/p/japan')).text()).includes('/p/work-visa'));
  await get('/admin/api/state'); const code = fs.readFileSync(path.join(dir, 'setup-code.txt'), 'utf8');
  assert.equal((await post('setup', { code: 'wrong', password: pw })).status, 401);
  assert.equal((await post('setup', { code, password: 'short' })).status, 400);
  assert.equal((await post('setup', { code, password: pw })).status, 200);
  assert.equal((await post('setup', { code, password: pw })).status, 400, 'second setup');
  assert.equal((await fetch(base + '/admin/api/delete', { method: 'POST', headers: { cookie }, body: '{"id":"umrah"}' })).status, 405, 'needs header');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
  const up = await post('upload', new Uint8Array(png)); assert.match(up.url, /^\/uploads\/\w+\.png$/); assert.equal((await get(up.url)).status, 200);
  assert.equal((await post('upload', new Uint8Array(Buffer.from('<svg onload=alert(1)>.........')))).status, 400);
  const pk = { type: 'tour', image: up.url, title: T('Bhutan <b>5 days</b>', 'ভুটান'), short: T('a'), desc: T('line'), includes: T('one\ntwo'), badge: T(''), visible: true };
  let r = await post('package', pk); assert.equal(r.status, 200); const id = r.packages[0].id; assert.equal(id, 'bhutan-b-5-days-b');
  let html = await (await get('/p/' + id)).text(); assert(html.includes('Bhutan &lt;b&gt;') && !html.includes('Bhutan <b>'));
  assert.equal((await post('package', { ...pk, image: 'javascript:alert(1)' })).status, 400);
  assert.equal((await post('package', { ...pk, id, title: T('Bhutan') })).packages[0].title.en, 'Bhutan');
  r = await post('move', { id, up: false }); assert.equal(r.packages[1].id, id);
  await post('toggle', { id, field: 'visible' }); assert.equal((await get('/p/' + id)).status, 404, 'hidden');
  r = await post('delete', { id }); assert(!r.packages.some(p => p.id === id)); assert.equal((await post('delete', { id })).status, 404);
  assert.equal(r.feedback.length, 1, 'bots are dropped'); const fid = r.feedback[0].id;
  await post('feedback-show', { id: fid }); html = await (await get('/bn/feedback')).text(); assert((await (await get('/')).text()).includes('Rima')); assert(html.includes('Rima &lt;i&gt;') && !html.includes('<script>x'));
  assert.equal((await post('feedback-delete', { id: fid })).feedback.length, 0);
  for (let i = 0; i < 5; i++) await say(note); assert.equal(await say(note), 429, 'feedback limit');
  assert.equal((await post('about', { ...r.settings.about, title: T('') })).status, 400);
  r = await post('about', { ...r.settings.about, title: T('Who we are') }); assert.equal(r.settings.about.title.en, 'Who we are');
  const s = r.settings; assert.equal((await post('settings', { ...s, phone: '' })).status, 400);
  assert.equal((await post('settings', { ...s, whatsapp: '01700-000000' })).status, 200); assert((await (await get('/')).text()).includes('wa.me/8801700000000')); assert((await (await get('/about')).text()).includes('Who we are'), 'settings keep About');
  const old = cookie; assert.equal((await post('password', { old: pw, password: pw + '2' })).status, 200);
  const now = cookie; cookie = old; assert.equal((await post('toggle', { id: 'umrah', field: 'visible' })).status, 401, 'old session ends'); cookie = now;
  await post('logout', {}); let last; for (let i = 0; i < 10; i++) last = await post('login', { password: 'nope' }); assert.equal(last.status, 429, 'throttled');
  console.log('All checks passed');
})().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => { srv.kill(); setTimeout(() => fs.rmSync(dir, { recursive: true, force: true }), 300); });
