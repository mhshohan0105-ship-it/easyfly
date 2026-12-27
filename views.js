const fs = require('fs'), path = require('path');
const guide = require('./guide');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const v = {}; for (const f of fs.readdirSync(path.join(__dirname, 'public'))) v[f] = `/assets/${f}?v=${Math.round(fs.statSync(path.join(__dirname, 'public', f)).mtimeMs).toString(36)}`;

const UI = {
  en: { waChat: 'Chat on WhatsApp', see: 'Places to see', know: 'Good to know', money: 'Money', clock: 'Time', season: 'Best months', home: 'Home', services: 'What we do', all2: 'Read all feedback', give: 'Give feedback', intro: { umrah: 'Umrah visa, air ticket and hotel, arranged together.', visa: 'Pick a country. We tell you which papers you need and prepare the file.', ticket: 'Tell us where and when. We find a flight that suits you and book it.', hotel: 'Tell us the city, dates and budget. We find a hotel and book the room.', tour: 'Flight, hotel and sightseeing planned as one trip.', work: 'Ask us which countries are open now and what you need to apply.', about: 'A travel agency in Azimpur, Dhaka.', contact: 'Call, send a message or visit the office.' }, about: 'About us', feedback: 'Feedback', workAsk: 'Ask on WhatsApp', askText: 'Hello Easy Fly, I want to know about: ', fbTitle: 'How was your trip with us?', fbText: 'Tell us what went well and what we should do better.', fbName: 'Your name', fbRate: 'Your rating', fbStar: ' out of 5', fbMsg: 'Your feedback', fbSend: 'Send feedback', fbNote: 'We may show your name and feedback on this website.', fbOk: 'Thank you. We have received your feedback.', fbErr: 'It could not be sent. Please check the form and try again.', fbMany: 'You have sent several already. Please try again later.', fbShown: 'What travellers say', umrah: 'Umrah', visa: 'Visa', ticket: 'Air tickets', hotel: 'Hotel booking', tour: 'Tours', work: 'Work visa', contact: 'Contact us', start: 'Start with one of these', packages: 'Packages', details: 'See details', included: 'What we arrange', call: 'Call', message: 'Message us', whatsapp: 'WhatsApp', map: 'Open in Google Maps', contactTitle: 'Talk to us about your trip', address: 'Office', phone: 'Phone', email: 'Email', more: 'You may also like', prev: 'Previous packages', next: 'More packages', menu: 'Menu', missing: 'This page is not here any more', missingText: 'The package may have ended. See what is available now.', skip: 'Skip to content', facebook: 'Facebook', desc: 'Visas, air tickets, hotel booking, Umrah and tour packages from Easy Fly in Azimpur, Dhaka.' },
  bn: { waChat: 'হোয়াটসঅ্যাপে লিখুন', see: 'যা যা দেখবেন', know: 'জেনে রাখুন', money: 'মুদ্রা', clock: 'সময়', season: 'যাওয়ার ভালো সময়', home: 'হোম', services: 'আমরা যা করি', all2: 'সব মতামত পড়ুন', give: 'মতামত দিন', intro: { umrah: 'ওমরাহ ভিসা, এয়ার টিকেট আর হোটেল, সব একসাথে।', visa: 'দেশ বেছে নিন। কী কী কাগজ লাগবে জানিয়ে ফাইল তৈরি করে দিই।', ticket: 'কোথায় আর কবে যাবেন বলুন। সুবিধামতো ফ্লাইট খুঁজে টিকেট কেটে দিই।', hotel: 'শহর, তারিখ আর বাজেট বলুন। হোটেল খুঁজে রুম বুক করে দিই।', tour: 'ফ্লাইট, হোটেল আর ঘোরাঘুরি মিলিয়ে পুরো ট্রিপের প্ল্যান।', work: 'এখন কোন কোন দেশে সুযোগ আছে আর আবেদন করতে কী লাগবে, জেনে নিন।', about: 'আজিমপুর, ঢাকার একটি ট্রাভেল এজেন্সি।', contact: 'কল করুন, মেসেজ দিন কিংবা অফিসে চলে আসুন।' }, about: 'আমাদের সম্পর্কে', feedback: 'মতামত', workAsk: 'হোয়াটসঅ্যাপে জিজ্ঞেস করুন', askText: 'আসসালামু আলাইকুম, এই বিষয়ে জানতে চাই: ', fbTitle: 'আমাদের সাথে অভিজ্ঞতা কেমন ছিল?', fbText: 'কী ভালো লেগেছে আর কোথায় আরও ভালো করা উচিত, লিখে জানান।', fbName: 'আপনার নাম', fbRate: 'কত স্টার দেবেন', fbStar: ' / ৫', fbMsg: 'আপনার মতামত', fbSend: 'মতামত পাঠান', fbNote: 'আপনার নাম ও মতামত এই ওয়েবসাইটে দেখানো হতে পারে।', fbOk: 'ধন্যবাদ। আপনার মতামত পেয়েছি।', fbErr: 'পাঠানো যায়নি। ফরমটা দেখে আবার চেষ্টা করুন।', fbMany: 'আপনি কয়েকবার পাঠিয়েছেন। পরে আবার চেষ্টা করুন।', fbShown: 'যাত্রীরা যা বলছেন', umrah: 'ওমরাহ', visa: 'ভিসা', ticket: 'এয়ার টিকেট', hotel: 'হোটেল বুকিং', tour: 'ট্যুর', work: 'ওয়ার্ক ভিসা', contact: 'যোগাযোগ', start: 'এখান থেকে শুরু করুন', packages: 'প্যাকেজ', details: 'বিস্তারিত দেখুন', included: 'আমরা যা যা করে দিই', call: 'কল করুন', message: 'মেসেজ করুন', whatsapp: 'হোয়াটসঅ্যাপ', map: 'গুগল ম্যাপে দেখুন', contactTitle: 'আপনার ট্রিপ নিয়ে কথা বলুন', address: 'অফিস', phone: 'ফোন', email: 'ইমেইল', more: 'এগুলোও দেখতে পারেন', prev: 'আগের প্যাকেজ', next: 'পরের প্যাকেজ', menu: 'মেনু', missing: 'পেজটা এখন আর নেই', missingText: 'প্যাকেজটা হয়তো শেষ হয়ে গেছে। এখন কী কী আছে দেখে নিন।', skip: 'মূল অংশে যান', facebook: 'ফেসবুক', desc: 'আজিমপুর, ঢাকার ইজি ফ্লাই থেকে ভিসা, এয়ার টিকেট, হোটেল বুকিং, ওমরাহ ও ট্যুর প্যাকেজ।' },
};
// Work visas have their own section, so they stay out of the first screen, tabs and grid.
const main = list => list.filter(p => p.type !== 'work');
const TYPES = ['umrah', 'visa', 'ticket', 'hotel', 'tour', 'work'];
// Every section is a page of its own. Address -> what it shows.
const PAGES = { umrah: 'umrah', visa: 'visa', 'air-tickets': 'ticket', 'hotel-booking': 'hotel', tours: 'tour', 'work-visa': 'work', about: 'about', feedback: 'feedback', contact: 'contact' };
const at = (lang, key) => `${lang === 'bn' ? '/bn' : ''}/${Object.keys(PAGES).find(k => PAGES[k] === key)}`;
const tr = (o, lang) => (o && (o[lang] || o.en)) || '';
const root = lang => (lang === 'bn' ? '/bn' : '/');
const link = (lang, p) => `${lang === 'bn' ? '/bn' : ''}/p/${p.id}`;
const stock = u => u.startsWith('https://images.unsplash.com/');
const src = (u, w) => (stock(u) ? `${u.split('?')[0]}?w=${w}&q=75&auto=format&fit=crop` : u);
function img(u, alt, sizes, eager) {
  const set = stock(u) ? ` srcset="${[400, 700, 1100, 1600, 2400].map(w => `${esc(src(u, w))} ${w}w`).join(', ')}" sizes="${sizes}"` : '';
  return `<img src="${esc(src(u, 1100))}"${set} alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
const tel = s => 'tel:' + s.replace(/[^\d+]/g, '');
const WA_ICON = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
const wa = (s, text) => { const d = s.replace(/\D/g, ''); return 'https://wa.me/' + (d.startsWith('0') ? '88' + d : d) + (text ? '?text=' + encodeURIComponent(text) : ''); };
const STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"/></svg>';
// The curve and plane from the logo, along the bottom of the first photo.
const sweep = `<div class="sweep" aria-hidden="true"><svg viewBox="0 530 1440 370" preserveAspectRatio="none"><path fill="#fff" d="M0 560C340 730 860 700 1200 530C920 730 360 780 0 640Z"/><path class="sea" d="M0 625C400 760 900 730 1440 560V900H0Z"/></svg><img src="${v['plane.png']}" alt=""></div>`;
const curve = `<svg class="curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path fill="#ffc80a" d="M0 40C420 130 960 110 1440 0V26C960 126 420 144 0 60Z"/><path fill="#fff" d="M0 56C420 140 960 122 1440 22V120H0Z"/></svg>`;
const lines = s => s.split('\n').map(x => x.trim()).filter(Boolean);
const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d === 'l' ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'}"/></svg>`;

function layout({ lang, origin, s, list }, { title, desc, image, pathEn, body, cls = '', index = true, here }) {
  const t = UI[lang], other = lang === 'bn' ? 'en' : 'bn', url = l => (l === 'bn' ? '/bn' + (pathEn === '/' ? '' : pathEn) : pathEn);
  const types = TYPES.filter(k => list.some(p => p.type === k));
  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${index ? `<link rel="canonical" href="${origin}${url(lang)}"><link rel="alternate" hreflang="en" href="${origin}${url('en')}"><link rel="alternate" hreflang="bn" href="${origin}${url('bn')}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website"><meta property="og:site_name" content="Easy Fly"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${esc((image.startsWith('/') ? origin : '') + src(image, 1200))}">
<meta name="theme-color" content="#0072b5"><link rel="icon" type="image/png" href="${v['logo.png']}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@1,700;1,800&family=Figtree:wght@400;500;600;700${lang === 'bn' ? '&family=Baloo+Da+2:wght@700&family=Hind+Siliguri:wght@400;500;600;700' : ''}&display=swap">
<link rel="stylesheet" href="${v['style.css']}"><script src="${v['site.js']}"></script></head>
<body class="${cls}"><a class="skip" href="#main">${t.skip}</a>
<header class="top"><a class="logo" href="${root(lang)}"><img src="${v['mark.png']}" width="480" height="226" alt="Easy Fly"></a>
<nav id="menu" aria-label="${t.menu}"><a class="small-only" href="${root(lang)}"${here === 'home' ? ' aria-current="page"' : ''}>${t.home}</a>${[...types, 'about', 'feedback', 'contact'].map(k => `<a href="${at(lang, k)}"${k === 'feedback' ? ' class="small-only"' : ''}${k === here ? ' aria-current="page"' : ''}>${t[k]}</a>`).join('')}</nav>
<a class="lang" href="${url(other)}" hreflang="${other}" lang="${other}" data-lang>${other === 'bn' ? 'বাংলা' : 'English'}</a>
<a class="btn" href="${tel(s.phone)}">${esc(s.phone)}</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="${t.menu}"><i></i><i></i></button></header>
<main id="main">${body}</main>
<footer><div class="wrap foot"><a href="${root(lang)}"><img class="flogo" src="${v['mark.png']}" width="480" height="226" alt="Easy Fly" loading="lazy"></a>
<ul>${types.map(k => `<li><a href="${at(lang, k)}">${t[k]}</a></li>`).join('')}</ul><ul>${['about', 'feedback', 'contact'].map(k => `<li><a href="${at(lang, k)}">${t[k]}</a></li>`).join('')}${s.facebook ? `<li><a href="${esc(s.facebook)}" target="_blank" rel="noopener">${t.facebook}</a></li>` : ''}</ul>
<p><a class="big" href="${tel(s.phone)}">${esc(s.phone)}</a>${esc(tr(s.address, lang))}</p></div>
<div class="wrap base"><span>© ${new Date().getFullYear()} Easy Fly</span><span>${lang === 'bn' ? 'ওয়েবসাইট তৈরি করেছে' : 'Website by'} <a class="by" href="https://scalebbd.com/" target="_blank" rel="noopener">ScaleB</a></span></div></footer>
${s.whatsapp ? `<a class="wa" href="${wa(s.whatsapp)}" target="_blank" rel="noopener" aria-label="${t.waChat}">${WA_ICON}</a>` : ''}
</body></html>`;
}
const actions = (s, t) => `<a class="btn" href="${tel(s.phone)}">${t.call} ${esc(s.phone)}</a>${s.whatsapp ? `<a class="btn line" href="${wa(s.whatsapp)}" target="_blank" rel="noopener">${t.whatsapp}</a>` : ''}${s.messenger ? `<a class="btn line" href="${esc(s.messenger)}" target="_blank" rel="noopener">${t.message}</a>` : ''}`;
const card = (p, lang) => `<li data-type="${p.type}"><a class="card" href="${link(lang, p)}"><span class="pic">${img(p.image, '', '(max-width:600px) 92vw, (max-width:1000px) 45vw, 400px')}${tr(p.badge, lang) ? `<em>${esc(tr(p.badge, lang))}</em>` : ''}</span><h3>${esc(tr(p.title, lang))}</h3><p>${esc(tr(p.short, lang) || UI[lang][p.type])}</p></a></li>`;

const quotes = (said, lang) => `<ul>${said.map(f => `<li><span class="got" role="img" aria-label="${num(f.rating, lang)}${UI[lang].fbStar}">${STAR.repeat(f.rating)}</span><blockquote>${lines(f.text).map(x => `<p>${esc(x)}</p>`).join('')}</blockquote><b>${esc(f.name)}</b> <time datetime="${esc(f.at.slice(0, 10))}">${new Date(f.at).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'Asia/Dhaka' })}</time></li>`).join('')}</ul>`;

function home(c) {
  const { lang, s } = c, t = UI[lang], h = s.hero, row = main(c.list).filter(p => p.featured), types = TYPES.filter(k => c.list.some(p => p.type === k)), um = c.list.find(p => p.type === 'umrah'), said = (c.feedback || []).slice(0, 3);
  const body = `<section class="hero"><div class="bg" data-drift>${img(h.image, '', '100vw', true)}</div>${sweep}
<div class="say"><h1><span>${esc(tr(h.line1, lang))}</span> <span>${esc(tr(h.line2, lang))}</span></h1><p>${esc(tr(h.text, lang))}</p><a class="btn" href="${at(lang, 'contact')}">${esc(tr(h.button, lang) || t.contact)}</a></div>
${row.length ? `<div class="strip"><div class="bar"><h2 class="sr">${t.start}</h2><div class="arrows"><button type="button" data-go="-1" aria-label="${t.prev}">${arrow('l')}</button><button type="button" data-go="1" aria-label="${t.next}">${arrow('r')}</button></div></div>
<ul class="row">${row.map((p, i) => `<li style="--i:${i}"><a class="tile" href="${link(lang, p)}">${img(p.image, '', '300px', true).replace('fetchpriority="high" ', '')}<b>${esc(tr(p.title, lang))}</b><span>${esc(tr(p.short, lang) || t[p.type])}</span></a></li>`).join('')}</ul></div>` : ''}</section>
<section class="wrap services"><h2 class="rise">${t.services}</h2><ul class="rise">${types.map(k => `<li><a href="${at(lang, k)}"><span class="pic">${img(guide.HEAD[k], '', '180px')}</span><h3>${t[k]}</h3><p>${t.intro[k]}</p>${arrow('r')}</a></li>`).join('')}</ul></section>
${um ? `<section class="umrah"><div class="pic">${img(um.image, tr(um.title, lang), '(max-width:900px) 100vw, 50vw')}</div><div class="txt rise"><h2>${t.umrah}</h2><p>${esc(tr(um.desc, lang))}</p><a class="btn" href="${at(lang, 'umrah')}">${t.details}</a></div></section>` : ''}
${types.includes('tour') ? blocks(guide.BLOCKS.tour.slice(0, 1), lang, s) : ''}
${said.length ? `<section class="wrap said solo"><h2>${t.fbShown}</h2>${quotes(said, lang)}<a class="btn" href="${at(lang, 'feedback')}">${t.all2}</a></section>` : ''}`;
  return layout(c, { title: lang === 'bn' ? 'Easy Fly | ভিসা, এয়ার টিকেট, ওমরাহ ও ট্যুর' : 'Easy Fly | Visa, air tickets, Umrah and tours from Dhaka', desc: t.desc, image: h.image, pathEn: '/', body, cls: 'home', here: 'home' });
}
const head = (title, text, photo) => `<section class="hero small lead"><div class="bg" data-drift>${img(photo, '', '100vw', true)}</div>${curve}<div class="wrap say"><h1><span>${esc(title)}</span></h1>${text ? `<p>${esc(text)}</p>` : ''}</div></section>`;
// The longer reading from guide.js. Each kind of block has its own layout.
const bullets = (x, lang, cls) => `<ul class="${cls}">${lines(tr(x, lang)).map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
const lead = (b, lang) => `<h2>${esc(tr(b.h, lang))}</h2>${b.text ? `<p>${esc(tr(b.text, lang))}</p>` : ''}`;
const KINDS = {
  mosaic: (b, lang) => `<section class="wrap wall"><div class="lead2 rise">${lead(b, lang)}</div><ul class="n${b.items.length} rise">${b.items.map(([u, h, x], i) => `<li>${img(u, '', i ? '(max-width:700px) 92vw, 45vw' : '(max-width:700px) 92vw, 60vw')}<div><h3>${esc(tr(h, lang))}</h3><p>${esc(tr(x, lang))}</p></div></li>`).join('')}</ul></section>`,
  split: (b, lang) => `<section class="wrap split${b.flip ? ' flip' : ''}"><div class="pic rise">${img(b.photo, '', '(max-width:1000px) 92vw, 46vw')}</div><div class="rise">${lead(b, lang)}${bullets(b.items, lang, 'checks' + (b.bad ? ' no' : ''))}</div></section>`,
  steps: (b, lang) => `<section class="steps ${b.tone}"><div class="wrap"><h2 class="rise">${esc(tr(b.h, lang))}</h2><ol class="rise">${b.items.map(([h, x]) => `<li><h3>${esc(tr(h, lang))}</h3><p>${esc(tr(x, lang))}</p></li>`).join('')}</ol></div></section>`,
  papers: (b, lang) => `<section class="papers ${b.tone || ''}"><div class="wrap"><div class="lead2 rise">${lead(b, lang)}</div><div class="cols c${b.cols.length} rise">${b.cols.map(([h, x]) => `<div><h3>${esc(tr(h, lang))}</h3>${bullets(x, lang, 'dots')}</div>`).join('')}</div></div></section>`,
  faq: (b, lang) => `<section class="wrap faq"><h2 class="rise">${esc(tr(b.h, lang))}</h2><div class="rise">${b.items.map(([q, a]) => `<details><summary>${esc(tr(q, lang))}</summary><p>${esc(tr(a, lang))}</p></details>`).join('')}</div></section>`,
  band: (b, lang, s, title) => `<section class="band">${img(b.photo, '', '100vw')}<div class="wrap rise"><h2>${esc(tr(b.h, lang))}</h2>${ask({ title }, s, UI[lang], lang)}</div></section>`,
};
const blocks = (bs, lang, s, title) => (bs || []).map(b => KINDS[b.k](b, lang, s, title)).join('');
const both = key => ({ en: UI.en[key], bn: UI.bn[key] });
function country(id, lang) {
  const g = guide.PLACES[id], t = UI[lang]; if (!g) return '';
  return `<section class="wrap places"><h2 class="rise">${t.see}</h2><ul class="rise">${g.see.map(([u, h, x]) => `<li><div class="pic">${img(u, '', '(max-width:700px) 92vw, 45vw')}</div><h3>${esc(tr(h, lang))}</h3><p>${esc(tr(x, lang))}</p></li>`).join('')}</ul></section>
<section class="know"><div class="wrap rise"><h2>${t.know}</h2><dl>${['money', 'clock', 'season'].map(k => `<div><dt>${t[k]}</dt><dd>${esc(tr(g[k], lang))}</dd></div>`).join('')}</dl></div></section>`;
}
const ask = (p, s, t, lang) => `<div class="acts">${s.whatsapp ? `<a class="btn" href="${esc(wa(s.whatsapp, t.askText + tr(p.title, lang)))}" target="_blank" rel="noopener">${t.workAsk}</a>` : ''}<a class="btn ${s.whatsapp ? 'line' : ''}" href="${tel(s.phone)}">${t.call} ${esc(s.phone)}</a></div>`;

// One page for one menu item. Returns nothing when a package type has no packages, so the address gives 404.
function page(c, slug) {
  const key = PAGES[slug], { lang, s } = c, t = UI[lang], a = s.about, said = c.feedback || []; let title = t[key], intro = t.intro[key], body, image = guide.HEAD[key];
  if (TYPES.includes(key)) {
    const list = c.list.filter(p => p.type === key); if (!list.length) return;
    // One or two packages are shown in full. More than that become a grid of cards.
    body = list.length < 3 ? list.map(p => { const same = tr(p.title, lang) === title; return `<section class="wrap work"><div class="rise"><h2>${esc((same && tr(p.short, lang)) || tr(p.title, lang))}</h2>${tr(p.badge, lang) ? `<p class="badge">${esc(tr(p.badge, lang))}</p>` : ''}${lines(tr(p.desc, lang)).map(x => `<p>${esc(x)}</p>`).join('')}${inc(p, lang)}${ask(p, s, t, lang)}</div><div class="pic rise">${img(p.image, tr(p.title, lang), '(max-width:900px) 92vw, 46vw')}</div></section>`; }).join('')
      : `<section class="wrap packages"><h2 class="sr">${t.packages}</h2><ul class="grid${list.length % 4 === 0 ? ' four' : ''}">${list.map(p => card(p, lang)).join('')}</ul></section>`;
  } else if (key === 'about') { title = tr(a.title, lang);
    body = `<section class="us wrap"><div class="ring rise">${img(a.image, '', '(max-width:900px) 80vw, 480px')}</div><div class="rise">${lines(tr(a.text, lang)).map(x => `<p>${esc(x)}</p>`).join('')}${inc({ includes: a.points }, lang)}<div class="acts"><a class="btn" href="${at(lang, 'contact')}">${t.contact}</a></div></div></section>`;
  } else if (key === 'contact') {
    body = `<section class="wrap contact"><div class="rise"><h2>${t.contactTitle}</h2><div class="acts">${actions(s, t)}</div></div>
<dl class="rise"><div><dt>${t.phone}</dt><dd><a href="${tel(s.phone)}">${esc(s.phone)}</a>${tr(s.hours, lang) ? `<br>${esc(tr(s.hours, lang))}` : ''}</dd></div>
${tr(s.address, lang) ? `<div><dt>${t.address}</dt><dd>${esc(tr(s.address, lang))}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.address.en)}" target="_blank" rel="noopener">${t.map}</a></dd></div>` : ''}
${s.email ? `<div><dt>${t.email}</dt><dd><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></dd></div>` : ''}</dl></section>`;
  } else { intro = t.fbText;
    body = `<section class="wrap feedback"><h2 class="rise">${t.fbTitle}</h2>
<form class="rise" data-feedback data-ok="${t.fbOk}" data-err="${t.fbErr}" data-many="${t.fbMany}"><label for="fb-name">${t.fbName}<input id="fb-name" name="name" maxlength="60" autocomplete="name" required></label>
<fieldset><legend>${t.fbRate}</legend><div class="stars">${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="rating" value="${n}" required aria-label="${num(n, lang)}${t.fbStar}">${STAR}</label>`).join('')}</div></fieldset>
<label for="fb-text">${t.fbMsg}<textarea id="fb-text" name="text" minlength="3" maxlength="1000" rows="5" required></textarea></label>
<label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<p class="note">${t.fbNote}</p><button class="btn" type="submit">${t.fbSend}</button><p class="told" role="status"></p></form>
${said.length ? `<div class="said"><h2>${t.fbShown}</h2>${quotes(said, lang)}</div>` : ''}</section>`; }
  return layout(c, { title: `${title} | Easy Fly`, desc: key === 'feedback' ? t.fbText : intro, image, pathEn: '/' + slug, body: head(title, intro, image) + body + blocks(guide.BLOCKS[key], lang, s, both(key)), cls: 'inner', here: key });
}
const num = (n, lang) => (lang === 'bn' ? '০১২৩৪৫'[n] : String(n));
const inc = (p, lang) => { const l = lines(tr(p.includes, lang)); return l.length ? `<ul class="ticks">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''; };

function detail(c, p) {
  const { lang, s } = c, list = main(c.list), t = UI[lang], title = tr(p.title, lang), list2 = inc(p, lang);
  const more = [...list.filter(x => x.id !== p.id && x.type === p.type), ...list.filter(x => x.type !== p.type)].slice(0, 3);
  const body = `<section class="hero small"><div class="bg" data-drift>${img(p.image, title, '100vw', true)}</div>${curve}<div class="wrap say"><a class="back" href="${at(lang, p.type)}">${arrow('l')}${t[p.type]}</a><h1><span>${esc(title)}</span></h1><p>${esc(tr(p.short, lang) || t[p.type])}</p></div></section>
<section class="wrap about"><div class="rise">${tr(p.badge, lang) ? `<p class="badge">${esc(tr(p.badge, lang))}</p>` : ''}${lines(tr(p.desc, lang)).map(x => `<p>${esc(x)}</p>`).join('')}<div class="acts">${actions(s, t)}</div></div>${list2 ? `<div class="rise"><h2>${t.included}</h2>${list2}</div>` : ''}</section>
${country(p.id, lang)}${p.type === 'visa' || p.type === 'ticket' ? blocks(guide.BLOCKS[p.type].filter(b => b.k === 'papers' || b.k === 'band'), lang, s, p.title) : blocks(guide.BLOCKS[p.type], lang, s, p.title)}
${more.length ? `<section class="wrap packages more"><h2 class="rise">${t.more}</h2><ul class="grid">${more.map(x => card(x, lang)).join('')}</ul></section>` : ''}`;
  return layout(c, { title: `${title}: ${tr(p.short, lang) || t[p.type]} | Easy Fly`, desc: tr(p.desc, lang).slice(0, 160) || t.desc, image: p.image, pathEn: '/p/' + p.id, body, cls: 'inner', here: p.type });
}
const missing = c => layout(c, { title: UI[c.lang].missing + ' | Easy Fly', desc: UI[c.lang].desc, image: c.s.hero.image, pathEn: '/', index: false, cls: 'inner', body: `<section class="hero small"><div class="bg">${img(c.s.hero.image, '', '100vw', true)}</div>${curve}<div class="wrap say"><h1><span>${UI[c.lang].missing}</span></h1><p>${UI[c.lang].missingText}</p><a class="btn" href="${root(c.lang)}">${UI[c.lang].home}</a></div></section>` });
const sitemap = (o, list) => `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/bn', ...Object.keys(PAGES).filter(k => !TYPES.includes(PAGES[k]) || list.some(p => p.type === PAGES[k])).flatMap(k => ['/' + k, '/bn/' + k]), ...list.flatMap(p => ['/p/' + p.id, '/bn/p/' + p.id])].map(u => `<url><loc>${o}${u}</loc></url>`).join('')}</urlset>`;
const admin = () => `<!DOCTYPE html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Easy Fly অ্যাডমিন</title><link rel="icon" type="image/png" href="${v['logo.png']}"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Hind+Siliguri:wght@400;500;600;700&display=swap"><link rel="stylesheet" href="${v['admin.css']}"><script src="${v['admin.js']}" defer></script></head><body><div id="app" data-logo="${v['logo.png']}"></div><noscript>JavaScript চালু করুন।</noscript></body></html>`;
module.exports = { PAGES, home, page, detail, missing, sitemap, admin };
