const fs = require('fs'), path = require('path');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const v = {}; for (const f of fs.readdirSync(path.join(__dirname, 'public'))) v[f] = `/assets/${f}?v=${Math.round(fs.statSync(path.join(__dirname, 'public', f)).mtimeMs).toString(36)}`;

const UI = {
  en: { all: 'All', umrah: 'Umrah', visa: 'Visa', ticket: 'Air tickets', tour: 'Tours', work: 'Work visa', workLine: 'We also help with work visas.', contact: 'Contact', start: 'Start with one of these', packages: 'Packages', packagesText: 'Choose one and call or message us. We will tell you what is included and what to bring.', details: 'See details', included: 'What we arrange', call: 'Call', message: 'Message us', whatsapp: 'WhatsApp', map: 'Open in Google Maps', contactTitle: 'Talk to us about your trip', address: 'Office', phone: 'Phone', email: 'Email', back: 'All packages', more: 'You may also like', prev: 'Previous packages', next: 'More packages', menu: 'Menu', missing: 'This page is not here any more', missingText: 'The package may have ended. See what is available now.', skip: 'Skip to content', facebook: 'Facebook', desc: 'Visas, air tickets, Umrah and tour packages from Easy Fly in Azimpur, Dhaka.' },
  bn: { all: 'সব', umrah: 'ওমরাহ', visa: 'ভিসা', ticket: 'এয়ার টিকেট', tour: 'ট্যুর', work: 'ওয়ার্ক ভিসা', workLine: 'আমরা ওয়ার্ক ভিসার কাজেও সহায়তা করি।', contact: 'যোগাযোগ', start: 'এখান থেকে শুরু করুন', packages: 'প্যাকেজ', packagesText: 'একটা বেছে নিয়ে কল বা মেসেজ করুন। কী কী থাকছে আর কী কাগজ লাগবে, আমরা জানিয়ে দেব।', details: 'বিস্তারিত দেখুন', included: 'আমরা যা যা করে দিই', call: 'কল করুন', message: 'মেসেজ করুন', whatsapp: 'হোয়াটসঅ্যাপ', map: 'গুগল ম্যাপে দেখুন', contactTitle: 'আপনার ট্রিপ নিয়ে কথা বলুন', address: 'অফিস', phone: 'ফোন', email: 'ইমেইল', back: 'সব প্যাকেজ', more: 'এগুলোও দেখতে পারেন', prev: 'আগের প্যাকেজ', next: 'পরের প্যাকেজ', menu: 'মেনু', missing: 'পেজটা এখন আর নেই', missingText: 'প্যাকেজটা হয়তো শেষ হয়ে গেছে। এখন কী কী আছে দেখে নিন।', skip: 'মূল অংশে যান', facebook: 'ফেসবুক', desc: 'আজিমপুর, ঢাকার ইজি ফ্লাই থেকে ভিসা, এয়ার টিকেট, ওমরাহ ও ট্যুর প্যাকেজ।' },
};
// Work visas are kept out of the menu, first screen, tabs and grid on purpose: one quiet line below the grid.
const main = list => list.filter(p => p.type !== 'work');
const TYPES = ['umrah', 'visa', 'ticket', 'tour'];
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
const wa = s => { const d = s.replace(/\D/g, ''); return 'https://wa.me/' + (d.startsWith('0') ? '88' + d : d); };
const lines = s => s.split('\n').map(x => x.trim()).filter(Boolean);
const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d === 'l' ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'}"/></svg>`;

function layout({ lang, origin, s, list }, { title, desc, image, pathEn, body, cls = '', index = true }) {
  const t = UI[lang], other = lang === 'bn' ? 'en' : 'bn', url = l => (l === 'bn' ? '/bn' + (pathEn === '/' ? '' : pathEn) : pathEn);
  const types = TYPES.filter(k => list.some(p => p.type === k));
  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${index ? `<link rel="canonical" href="${origin}${url(lang)}"><link rel="alternate" hreflang="en" href="${origin}${url('en')}"><link rel="alternate" hreflang="bn" href="${origin}${url('bn')}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website"><meta property="og:site_name" content="Easy Fly"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${esc((image.startsWith('/') ? origin : '') + src(image, 1200))}">
<meta name="theme-color" content="#0a3440"><link rel="icon" type="image/png" href="${v['logo.png']}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Kaushan+Script${lang === 'bn' ? '&family=Hind+Siliguri:wght@400;500;600;700&family=Galada' : ''}&display=swap">
<link rel="stylesheet" href="${v['style.css']}"><script src="${v['site.js']}"></script></head>
<body class="${cls}"><a class="skip" href="#main">${t.skip}</a>
<header class="top"><a class="logo" href="${root(lang)}"><img src="${v['logo.png']}" width="76" height="76" alt="Easy Fly"></a>
<nav id="menu" aria-label="${t.menu}">${types.map(k => `<a href="${root(lang)}?type=${k}#packages" data-type="${k}">${t[k]}</a>`).join('')}<a href="#contact">${t.contact}</a></nav>
<a class="lang" href="${url(other)}" hreflang="${other}" lang="${other}" data-lang>${other === 'bn' ? 'বাংলা' : 'English'}</a>
<a class="btn" href="${tel(s.phone)}">${esc(s.phone)}</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="${t.menu}"><i></i><i></i></button></header>
<main id="main">${body}</main>
<section class="contact" id="contact"><div class="wrap"><div class="rise"><h2>${t.contactTitle}</h2><div class="acts">${actions(s, t)}</div></div>
<dl class="rise"><div><dt>${t.phone}</dt><dd><a href="${tel(s.phone)}">${esc(s.phone)}</a>${tr(s.hours, lang) ? `<br>${esc(tr(s.hours, lang))}` : ''}</dd></div>
${tr(s.address, lang) ? `<div><dt>${t.address}</dt><dd>${esc(tr(s.address, lang))}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.address.en)}" target="_blank" rel="noopener">${t.map}</a></dd></div>` : ''}
${s.email ? `<div><dt>${t.email}</dt><dd><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></dd></div>` : ''}</dl></div>
<footer class="wrap"><span>© ${new Date().getFullYear()} Easy Fly</span><span>${lang === 'bn' ? 'ওয়েবসাইট তৈরি করেছে' : 'Website by'} <a class="by" href="https://scalebbd.com/" target="_blank" rel="noopener">ScaleB</a></span>${s.facebook ? `<a href="${esc(s.facebook)}" target="_blank" rel="noopener">${t.facebook}</a>` : ''}</footer></section>
${s.whatsapp ? `<a class="wa" href="${wa(s.whatsapp)}" target="_blank" rel="noopener" aria-label="${t.whatsapp}">${WA_ICON}<span>${t.whatsapp}</span></a>` : ''}
</body></html>`;
}
const actions = (s, t) => `<a class="btn" href="${tel(s.phone)}">${t.call} ${esc(s.phone)}</a>${s.whatsapp ? `<a class="btn line" href="${wa(s.whatsapp)}" target="_blank" rel="noopener">${t.whatsapp}</a>` : ''}${s.messenger ? `<a class="btn line" href="${esc(s.messenger)}" target="_blank" rel="noopener">${t.message}</a>` : ''}`;
const card = (p, lang) => `<li data-type="${p.type}"><a class="card" href="${link(lang, p)}"><span class="pic">${img(p.image, '', '(max-width:600px) 92vw, (max-width:1000px) 45vw, 400px')}${tr(p.badge, lang) ? `<em>${esc(tr(p.badge, lang))}</em>` : ''}</span><h3>${esc(tr(p.title, lang))}</h3><p>${esc(tr(p.short, lang) || UI[lang][p.type])}</p></a></li>`;

function home(c) {
  const { lang, s } = c, list = main(c.list), work = c.list.filter(p => p.type === 'work'), t = UI[lang], h = s.hero, row = list.filter(p => p.featured), types = TYPES.filter(k => list.some(p => p.type === k)), um = list.find(p => p.type === 'umrah');
  const body = `<section class="hero"><div class="bg" data-drift>${img(h.image, '', '100vw', true)}</div>
<div class="say"><h1><span>${esc(tr(h.line1, lang))}</span> <span>${esc(tr(h.line2, lang))}</span></h1><p>${esc(tr(h.text, lang))}</p><a class="btn" href="#contact">${esc(tr(h.button, lang) || t.contact)}</a></div>
${row.length ? `<div class="strip"><div class="bar"><h2>${t.start}</h2><div class="arrows"><button type="button" data-go="-1" aria-label="${t.prev}">${arrow('l')}</button><button type="button" data-go="1" aria-label="${t.next}">${arrow('r')}</button></div></div>
<ul class="row">${row.map((p, i) => `<li style="--i:${i}"><a class="tile" href="${link(lang, p)}">${img(p.image, '', '300px', true).replace('fetchpriority="high" ', '')}<b>${esc(tr(p.title, lang))}</b><span>${esc(tr(p.short, lang) || t[p.type])}</span></a></li>`).join('')}</ul></div>` : ''}</section>
<section class="packages wrap" id="packages"><div class="intro rise"><h2>${t.packages}</h2><p>${t.packagesText}</p></div>
<div class="tabs rise" role="group" aria-label="${t.packages}"><button type="button" data-tab="all" aria-pressed="true">${t.all}</button>${types.map(k => `<button type="button" data-tab="${k}" aria-pressed="false">${t[k]}</button>`).join('')}</div>
<ul class="grid">${list.map(p => card(p, lang)).join('')}</ul>${work.length ? `<p class="also">${t.workLine} ${work.map(p => `<a href="${link(lang, p)}">${esc(tr(p.title, lang))}</a>`).join(', ')}</p>` : ''}</section>
${um ? `<section class="umrah"><div class="pic">${img(um.image, tr(um.title, lang), '(max-width:900px) 100vw, 50vw')}</div><div class="txt rise"><h2>${esc(tr(um.title, lang))}</h2><p>${esc(tr(um.desc, lang))}</p>${inc(um, lang)}<a class="btn" href="${link(lang, um)}">${t.details}</a></div></section>` : ''}`;
  return layout(c, { title: lang === 'bn' ? 'Easy Fly | ভিসা, এয়ার টিকেট, ওমরাহ ও ট্যুর' : 'Easy Fly | Visa, air tickets, Umrah and tours from Dhaka', desc: t.desc, image: h.image, pathEn: '/', body, cls: 'home' });
}
const inc = (p, lang) => { const l = lines(tr(p.includes, lang)); return l.length ? `<ul class="ticks">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''; };

function detail(c, p) {
  const { lang, s } = c, list = main(c.list), t = UI[lang], title = tr(p.title, lang), list2 = inc(p, lang);
  const more = [...list.filter(x => x.id !== p.id && x.type === p.type), ...list.filter(x => x.type !== p.type)].slice(0, 3);
  const body = `<section class="hero small"><div class="bg" data-drift>${img(p.image, title, '100vw', true)}</div><div class="wrap say"><a class="back" href="${root(lang)}#packages">${arrow('l')}${t.back}</a><h1><span>${esc(title)}</span></h1><p>${esc(tr(p.short, lang) || t[p.type])}</p></div></section>
<section class="wrap about"><div class="rise">${tr(p.badge, lang) ? `<p class="badge">${esc(tr(p.badge, lang))}</p>` : ''}${lines(tr(p.desc, lang)).map(x => `<p>${esc(x)}</p>`).join('')}<div class="acts">${actions(s, t)}</div></div>${list2 ? `<div class="rise"><h2>${t.included}</h2>${list2}</div>` : ''}</section>
${more.length ? `<section class="wrap packages more"><h2 class="rise">${t.more}</h2><ul class="grid">${more.map(x => card(x, lang)).join('')}</ul></section>` : ''}`;
  return layout(c, { title: `${title}: ${tr(p.short, lang) || t[p.type]} | Easy Fly`, desc: tr(p.desc, lang).slice(0, 160) || t.desc, image: p.image, pathEn: '/p/' + p.id, body, cls: 'inner' });
}
const missing = c => layout(c, { title: UI[c.lang].missing + ' | Easy Fly', desc: UI[c.lang].desc, image: c.s.hero.image, pathEn: '/', index: false, cls: 'inner', body: `<section class="hero small"><div class="bg">${img(c.s.hero.image, '', '100vw', true)}</div><div class="wrap say"><h1><span>${UI[c.lang].missing}</span></h1><p>${UI[c.lang].missingText}</p><a class="btn" href="${root(c.lang)}#packages">${UI[c.lang].back}</a></div></section>` });
const sitemap = (o, list) => `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/bn', ...list.flatMap(p => ['/p/' + p.id, '/bn/p/' + p.id])].map(u => `<url><loc>${o}${u}</loc></url>`).join('')}</urlset>`;
const admin = () => `<!DOCTYPE html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Easy Fly অ্যাডমিন</title><link rel="icon" type="image/png" href="${v['logo.png']}"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Hind+Siliguri:wght@400;500;600;700&display=swap"><link rel="stylesheet" href="${v['admin.css']}"><script src="${v['admin.js']}" defer></script></head><body><div id="app" data-logo="${v['logo.png']}"></div><noscript>JavaScript চালু করুন।</noscript></body></html>`;
module.exports = { home, detail, missing, sitemap, admin };
