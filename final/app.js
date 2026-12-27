/* Fills the page from details.js and runs the doors, countdown, language, calendar and petals. */
(function () {
  const D = window.DETAILS;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  const T = {
    en: {
      invite: 'WEDDING INVITATION', tap: 'Tap the seal to open', nHome: 'Home', nStory: 'Our Story', nEvents: 'Events',
      nGallery: 'Gallery', nVenue: 'Venue', nRsvp: 'RSVP', music: 'Music', together: 'Together with their families',
      request: 'Request the honour of your presence and blessings as we celebrate the joyous union of our children. Join us for a celebration filled with love, laughter and timeless moments as we begin this sacred journey.',
      save: 'SAVE THE DATE', pleasure: 'Request the pleasure of your company as we celebrate our union', days: 'Days', hours: 'Hours', mins: 'Minutes', secs: 'Seconds',
      calendar: 'Add to Calendar', families: 'Our Families', groom: 'THE GROOM', bride: 'THE BRIDE', son: 'Beloved son of', daughter: 'Beloved daughter of',
      together2: 'And now, together for always!', wevents: 'Wedding Events', ogallery: 'Our Gallery', kindly: 'Kindly RSVP',
      letus: 'Let us know if you can join us in our celebration!', wa: 'Confirm via WhatsApp', share: 'Share Invitation', withlove: 'With love,',
      tba: 'Time to be announced', ptba: 'Venue to be announced', vsoon: 'Venue details will be shared very soon.', directions: 'Get Directions',
      parents: 'Names to be added', copied: 'Link copied ✓', button: 'हिन्दी'
    },
    hi: {
      invite: 'शुभ विवाह निमंत्रण', tap: 'खोलने के लिए मुहर को स्पर्श करें', nHome: 'मुख्य', nStory: 'हमारी कहानी', nEvents: 'कार्यक्रम',
      nGallery: 'चित्र', nVenue: 'स्थल', nRsvp: 'उत्तर दें', music: 'संगीत', together: 'दोनों परिवारों की ओर से',
      request: 'हमारे बच्चों के मंगल परिणय के इस शुभ अवसर पर आपकी गरिमामयी उपस्थिति और आशीर्वाद सादर प्रार्थनीय है। प्रेम, हँसी और अविस्मरणीय पलों से भरे इस उत्सव में अवश्य पधारें।',
      save: 'यह तिथि याद रखें', pleasure: 'हमारे मिलन के उत्सव में आप सादर आमंत्रित हैं', days: 'दिन', hours: 'घंटे', mins: 'मिनट', secs: 'सेकंड',
      calendar: 'कैलेंडर में जोड़ें', families: 'हमारे परिवार', groom: 'वर', bride: 'वधू', son: 'प्रिय सुपुत्र', daughter: 'प्रिय सुपुत्री',
      together2: 'और अब, सदा के लिए साथ!', wevents: 'विवाह कार्यक्रम', ogallery: 'चित्र दीर्घा', kindly: 'कृपया सूचित करें',
      letus: 'बताइए, क्या आप हमारे उत्सव में सम्मिलित होंगे?', wa: 'व्हाट्सऐप से बताएँ', share: 'निमंत्रण साझा करें', withlove: 'स्नेह सहित,',
      tba: 'समय शीघ्र सूचित होगा', ptba: 'स्थान शीघ्र सूचित होगा', vsoon: 'विवाह स्थल की जानकारी शीघ्र साझा की जाएगी।', directions: 'रास्ता देखें',
      parents: 'नाम शीघ्र जोड़े जाएँगे', copied: 'लिंक कॉपी हो गया ✓', button: 'English'
    }
  };

  const G = '<svg viewBox="0 0 64 64" fill="none" stroke="#a87829" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
  const ICONS = {
    kalash: G + '<path d="M24 29h16l3 4c4 9 0 18-7 22H28c-7-4-11-13-7-22z" fill="#f6e2b4"/><path d="M26 29v-4h12v4M22 39h20M23 44h18"/><circle cx="32" cy="19" r="6" fill="#efd39a"/><path d="M27 22c-7 0-12-3-14-8 7-1 12 2 14 8zM37 22c7 0 12-3 14-8-7-1-12 2-14 8z" fill="#f4c6bc"/></svg>',
    haldi: G + '<path d="M10 34h44c0 12-10 20-22 20S10 46 10 34z" fill="#f6e2b4"/><ellipse cx="32" cy="34" rx="22" ry="5" fill="#edbb45"/><path d="M20 32c2-9 8-13 12-13s10 4 12 13" fill="#f3cc62"/><path d="M38 20l12-11M24 56h16"/><circle cx="13" cy="54" r="4" fill="#f0a63a"/><circle cx="51" cy="54" r="4" fill="#f0a63a"/></svg>',
    rings: G + '<circle cx="24" cy="39" r="15" stroke-width="3"/><circle cx="40" cy="39" r="15" stroke-width="3"/><path d="M36 17l4-7h8l4 7-8 7z" fill="#f6e2b4"/><path d="M36 17h16M28 12l-3-4M58 26l4-1"/></svg>',
    diya: G + '<path d="M9 40c6 15 40 15 46 0z" fill="#f6e2b4"/><ellipse cx="32" cy="40" rx="23" ry="5"/><path d="M32 33c-9-7-4-14 0-23 4 9 9 16 0 23z" fill="#f0b23f"/><path d="M20 55h24M14 26l5 4M50 26l-5 4"/></svg>'
  };

  let lang = localStorage.getItem('inv_lang') === 'hi' ? 'hi' : 'en';
  const pick = o => (o && (o[lang] || o.en)) || '';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const day = s => new Date(s + 'T00:00:00');
  const fmtDate = (d, opts) => d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-GB', opts);
  const fmtTime = t => !t ? '' : new Date('2000-01-01T' + t).toLocaleTimeString(lang === 'hi' ? 'hi-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit' });
  const names = () => { const g = pick(D.groom.name), b = pick(D.bride.name); return D.brideFirst ? [b, g] : [g, b]; };

  function render() {
    document.documentElement.lang = lang;
    const t = T[lang], [a, b] = names();
    $$('[data-t]').forEach(e => { e.textContent = t[e.dataset.t]; });
    $$('[data-names]').forEach(e => { e.textContent = a + ' & ' + b; });
    $$('[data-date]').forEach(e => { e.textContent = fmtDate(day(D.weddingDate), { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase(); });
    $('#first').textContent = a;
    $('#second').textContent = b;
    $('#lang').textContent = t.button;
    for (const [key, p] of [['g', D.groom], ['b', D.bride]]) {
      $('#' + key + 'Full').textContent = (pick(p.name) + ' ' + pick(p.surname)).trim();
      $('#' + key + 'Par').textContent = [pick(p.father), pick(p.mother)].filter(Boolean).join(' & ') || t.parents;
    }
    $('#storyTxt').textContent = pick(D.story);

    $('#eventList').replaceChildren(...D.events.map(ev => {
      const card = el('article', 'ev rv in' + (ev.main ? ' main' : ''));
      card.innerHTML = ICONS[ev.icon] || ICONS.diya;
      card.append(el('h3', '', pick(ev.name)),
        el('p', 'when', fmtDate(day(ev.date), { day: 'numeric', month: 'short', year: 'numeric' })),
        el('p', '', fmtDate(day(ev.date), { weekday: 'long' })),
        el('p', '', fmtTime(ev.time) || t.tba),
        el('p', '', pick(ev.place) || t.ptba));
      return card;
    }));

    const V = D.venue, box = $('#venueBox'), vn = pick(V.name), va = pick(V.address);
    box.replaceChildren();
    if (vn) box.append(el('h3', '', vn));
    if (va) box.append(el('p', '', va));
    if (!vn && !va) box.append(el('p', '', t.vsoon));
    if (V.map) { const l = el('a', 'btn', t.directions); l.href = V.map; l.target = '_blank'; l.rel = 'noopener'; box.append(l); }
    if (V.map && (va || vn)) {
      const f = el('iframe'); f.title = t.nVenue; f.loading = 'lazy';
      f.src = 'https://maps.google.com/maps?output=embed&q=' + encodeURIComponent(vn + ' ' + va);
      box.append(f);
    }

    const wa = $('#wa');
    wa.hidden = !D.whatsapp;
    if (D.whatsapp) wa.href = 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent((lang === 'hi' ? 'नमस्ते! हम इस विवाह में आएँगे: ' : 'Namaste! We will attend the wedding of ') + a + ' & ' + b);
    document.title = a + ' & ' + b + (lang === 'hi' ? ' | विवाह निमंत्रण' : ' | Wedding Invitation');
    tick();
  }

  function tick() {
    const main = D.events.find(e => e.main) || {};
    const left = Math.max(0, new Date(D.weddingDate + 'T' + (main.time || '00:00')) - new Date());
    $('#cdD').textContent = Math.floor(left / 864e5);
    $('#cdH').textContent = Math.floor(left / 36e5) % 24;
    $('#cdM').textContent = Math.floor(left / 6e4) % 60;
    $('#cdS').textContent = Math.floor(left / 1e3) % 60;
  }

  /* ---------- calendar file with every function ---------- */
  function calendar() {
    const [a, b] = names();
    const clean = s => String(s).replace(/([\\;,])/g, '\\$1').replace(/\n/g, ' ');
    const stamp = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const ymd = d => '' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN'];
    D.events.forEach((ev, i) => {
      const start = new Date(ev.date + 'T' + (ev.time || '00:00'));
      lines.push('BEGIN:VEVENT', 'UID:wedding-' + i + '-' + ev.date, 'DTSTAMP:' + stamp(new Date()));
      if (ev.time) lines.push('DTSTART:' + stamp(start), 'DTEND:' + stamp(new Date(+start + 3 * 36e5)));
      else lines.push('DTSTART;VALUE=DATE:' + ymd(start), 'DTEND;VALUE=DATE:' + ymd(new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1)));
      lines.push('SUMMARY:' + clean(pick(ev.name) + ' - ' + a + ' & ' + b));
      if (pick(ev.place)) lines.push('LOCATION:' + clean(pick(ev.place)));
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    const link = el('a');
    link.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }));
    link.download = 'wedding.ics';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  }

  /* ---------- gallery: your photos if present, otherwise the sample pictures ---------- */
  function gallery() {
    for (let i = 1; i <= 5; i++) {
      const btn = el('button'), img = el('img');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Picture ' + i);
      img.alt = '';
      img.onerror = () => { img.onerror = null; img.src = 'images/sample-' + i + '.webp'; };
      img.src = 'images/gallery-' + i + '.jpg';
      btn.onclick = () => {
        const z = el('button'); z.id = 'zoom'; z.type = 'button'; z.setAttribute('aria-label', 'Close picture');
        const big = el('img'); big.src = img.src; big.alt = '';
        z.append(big); z.onclick = () => z.remove();
        document.body.append(z); z.focus();
      };
      btn.append(img);
      $('#shots').append(btn);
    }
    const photo = $('#couplePhoto');
    photo.onload = () => { photo.hidden = false; $('.photo .ph').hidden = true; };
    photo.src = 'images/couple.jpg';
  }

  /* ---------- optional music: put images/music.mp3 in place and the button appears ---------- */
  const song = new Audio('images/music.mp3');
  song.loop = true;
  song.preload = 'metadata';
  song.onloadedmetadata = () => { $('#music').hidden = false; };
  const press = on => $('#music').setAttribute('aria-pressed', on);
  $('#music').onclick = () => { if (song.paused) song.play(); else song.pause(); };
  song.onplay = () => press(true);
  song.onpause = () => press(false);

  /* ---------- doors ---------- */
  function fit() {
    const w = innerWidth, h = innerHeight, r = 941 / 1672;
    // phones: fill the screen, trimming at most 9% each side; wide screens: full height, soft fill beside it
    const sw = w / h < r ? Math.min(h * r, w * 1.22) : h * r;
    $('#cover').style.setProperty('--sw', sw + 'px');
  }
  fit();
  addEventListener('resize', fit);

  function open() {
    if ($('#cover').classList.contains('open')) return;
    scrollTo(0, 0);
    $('#cover').classList.add('open');
    document.body.classList.remove('locked');
    if (!$('#music').hidden) song.play().catch(() => {});
    setTimeout(reveal, 900);
  }
  $('#seal').onclick = open;
  $('#cover').onclick = open;

  function reveal() {
    const io = new IntersectionObserver(list => list.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    }), { threshold: .1 });
    $$('.rv:not(.in)').forEach(e => io.observe(e));
  }

  /* highlight the section being read */
  const spy = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) $$('.links a').forEach(a => a.classList.toggle('on', a.hash === '#' + x.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  $('#lang').onclick = () => { lang = lang === 'en' ? 'hi' : 'en'; localStorage.setItem('inv_lang', lang); render(); };
  $$('[data-ics]').forEach(b => { b.onclick = calendar; });
  $('#share').onclick = async () => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); $('#share').textContent = T[lang].copied; }
    } catch (e) { /* the guest closed the share sheet */ }
  };

  /* ---------- falling rose petals ---------- */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const cv = $('#petals'), cx = cv.getContext('2d');
    const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
    size();
    addEventListener('resize', size);
    const P = Array.from({ length: 16 }, (_, i) => ({ x: Math.random(), y: Math.random(), s: 4 + Math.random() * 5, v: .0005 + Math.random() * .0009, a: Math.random() * 6, c: ['#eeaaa5', '#f4c6bc', '#e9c27c'][i % 3] }));
    (function frame() {
      cx.clearRect(0, 0, cv.width, cv.height);
      for (const p of P) {
        p.y += p.v; p.a += .015;
        if (p.y > 1.04) { p.y = -.04; p.x = Math.random(); }
        cx.globalAlpha = .75; cx.fillStyle = p.c; cx.beginPath();
        cx.ellipse(p.x * cv.width + Math.sin(p.a) * 22, p.y * cv.height, p.s, p.s * .55, p.a, 0, 6.3);
        cx.fill();
      }
      requestAnimationFrame(frame);
    })();
  }

  gallery();
  render();
})();
