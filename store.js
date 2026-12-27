// All content lives in data/content.json, so there is no database to set up.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const UPLOADS = path.join(DIR, 'uploads');
fs.mkdirSync(UPLOADS, { recursive: true });
const at = f => path.join(DIR, f);

function writeFile(name, text) {
  const tmp = at(name + '.' + crypto.randomBytes(4).toString('hex') + '.tmp');
  fs.writeFileSync(tmp, text, { mode: 0o600 });
  fs.renameSync(tmp, at(name));
}
const read = name => { try { return fs.readFileSync(at(name), 'utf8'); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } };

if (!read('content.json')) writeFile('content.json', JSON.stringify(require('./seed.js'), null, 1));
// Sites made before "About us" existed get it once, together with the new first photo if the old one was never changed.
{
  const data = JSON.parse(read('content.json')), seed = require('./seed.js').settings;
  if (!data.settings.about) {
    writeFile('content.backup.json', JSON.stringify(data, null, 1));
    data.settings.about = seed.about;
    if (data.settings.hero.image.includes('photo-1501785888041-af3ef285b470')) data.settings.hero.image = seed.hero.image;
    writeFile('content.json', JSON.stringify(data, null, 1));
  }
}
// Sites made before hotel booking existed get its entry once. If the admin deletes it later, it stays deleted.
{
  const data = JSON.parse(read('content.json'));
  if (!data.hotelAdded) {
    writeFile('content.backup.json', JSON.stringify(data, null, 1));
    if (!data.packages.some(p => p.type === 'hotel' || p.id === 'hotel-booking')) data.packages.push(require('./seed.js').packages.find(p => p.type === 'hotel'));
    data.hotelAdded = true; writeFile('content.json', JSON.stringify(data, null, 1));
  }
}
// The first button became "Plan My Trip". Saved wording changes once, and only if the admin never edited it.
{
  const data = JSON.parse(read('content.json'));
  if (!data.tripCaps) {
    writeFile('content.backup.json', JSON.stringify(data, null, 1));
    if (data.settings.hero.button.en === 'Plan my trip') data.settings.hero.button.en = 'Plan My Trip';
    data.tripCaps = true; writeFile('content.json', JSON.stringify(data, null, 1));
  }
}
if (!read('secret')) writeFile('secret', crypto.randomBytes(32).toString('hex'));

const content = () => JSON.parse(read('content.json'));
function save(data) {
  const old = read('content.json');
  if (old) writeFile('content.backup.json', old); // one step back, in case of a mistake
  writeFile('content.json', JSON.stringify(data, null, 1));
}

/* ---------- feedback from visitors, newest first ---------- */
const feedback = () => JSON.parse(read('feedback.json') || '[]');
const saveFeedback = list => writeFile('feedback.json', JSON.stringify(list, null, 1));
function addFeedback(f) {
  const list = [{ id: crypto.randomBytes(6).toString('hex'), at: new Date().toISOString(), shown: false, ...f }, ...feedback()];
  while (list.length > 1000) { const i = list.findLastIndex(x => !x.shown); list.splice(i < 0 ? list.length - 1 : i, 1); }
  saveFeedback(list);
}

/* ---------- admin password and sessions ---------- */
const account = () => { const t = read('admin.json'); return t ? JSON.parse(t) : null; };
const hash = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
function setupCode() { // only someone who can open the hosting files can read this
  if (account()) return null;
  let c = read('setup-code.txt');
  if (!c) { c = crypto.randomBytes(5).toString('hex'); writeFile('setup-code.txt', c); }
  return c.trim();
}
function setPassword(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  writeFile('admin.json', JSON.stringify({ salt, hash: hash(pw, salt) }));
  try { fs.unlinkSync(at('setup-code.txt')); } catch {}
}
const checkPassword = pw => { const a = account(); return !!a && same(hash(String(pw), a.salt), a.hash); };
const sign = exp => crypto.createHmac('sha256', read('secret') + (account() || {}).hash).update(String(exp)).digest('hex');
const newSession = () => { const exp = Date.now() + 7 * 864e5; return exp + '.' + sign(exp); };
const validSession = t => { const [exp, sig] = String(t || '').split('.'); return !!account() && Number(exp) > Date.now() && !!sig && same(sig, sign(exp)); };

module.exports = { UPLOADS, content, save, feedback, saveFeedback, addFeedback, account, setupCode, setPassword, checkPassword, newSession, validSession, same };
