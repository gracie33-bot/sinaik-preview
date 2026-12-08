/* Sin Aik Hardware — shared site behaviour: header, contact section, footer, language,
   WhatsApp picker, quote form, product catalogue and product detail. */
(function () {
  const T = window.SA_I18N, P = window.SA_PRODUCTS || [], C = window.SA_CATEGORIES || [];

  /* ---------- Store details (edit here) ---------- */
  const STORES = [
    {
      id: 'hq', nameKey: 'store.hq', areaKey: 'store.hqArea',
      address: 'No. 44, Jalan Intan, Batu 3½,<br>Off Jalan Sg. Besi,<br>57100 Kuala Lumpur',
      phone: '+60 14-752 9999', wa: '60147529999', email: 'sinaik99@gmail.com',
      map: 'https://maps.app.goo.gl/3fiZJjoWzq5EqgJcA', lat: 3.1111703, lng: 101.7059591
    },
    {
      id: 'bk', nameKey: 'store.bk', areaKey: 'store.bkArea',
      address: 'Lot 34549, Jalan KPB 2,<br><span class="nowrap">Kawasan Perindustrian Balakong,</span><br>43300 Balakong, Selangor',
      phone: '+60 12-313 4333', wa: '60123134333', email: 'sinaik22@gmail.com',
      map: 'https://maps.app.goo.gl/sutsDH6AWgpVZce56', lat: 3.0345067, lng: 101.7344844
    }
  ];
  /* Business hours. Also used for the live open/closed status. */
  const HOURS = { weekdays: '8:30am – 5:30pm', saturday: '8:30am – 1:00pm' };

  /* ---------- Language ----------
     English only for now (owner's request). The Chinese text is kept in i18n.js / products.js;
     to switch it back on, set SHOW_CHINESE to true. */
  const SHOW_CHINESE = false;
  const LANGS = SHOW_CHINESE ? [['en', 'EN', 'English'], ['zh', '中文', '中文']] : [];
  let lang = 'en';
  if (SHOW_CHINESE) {
    try { lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('sa-lang') || 'en'; } catch (e) {}
    if (!['en', 'zh'].includes(lang)) lang = 'en';
  }
  const t = (k) => (T[k] && (T[k][lang] || T[k].en)) || k;
  const L = (o) => (o && typeof o === 'object' ? (o[lang] || o.en) : o || '');
  window.SA = { t, L, get lang() { return lang; } };

  function applyText(root) {
    (root || document).querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    (root || document).querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });   // owner-chosen <b> keywords
    (root || document).querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    (root || document).querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem('sa-lang', l); } catch (e) {}
    document.documentElement.lang = l === 'zh' ? 'zh-Hans' : 'en';
    document.documentElement.dataset.lang = l;
    applyText();
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === l));
    document.dispatchEvent(new CustomEvent('sa:lang'));
  }

  const wa = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
  const logo = '<img src="assets/img/logo.svg" alt="" width="42" height="44">';
  const brand = '<span class="brand__text"><b>Sin Aik Hardware</b><small>振益五金</small></span>';

  /* ---------- Header: links listed in the bar ---------- */
  const page = document.body.dataset.page || '';
  const HOME = ['index.html', 'nav.home', 'home'];
  // Header and mobile menu: no Home link (the logo goes home). The footer sitemap keeps it.
  const NAV = [['products.html', 'nav.products', 'products'], ['services.html', 'nav.services', 'services'], ['about.html', 'nav.about', 'about'], ['contact.html', 'nav.contact', 'contact']];
  const current = (id) => id === page || (page === 'product' && id === 'products');
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="wrap site-header__in">
      <a class="brand" href="index.html" aria-label="Sin Aik Hardware home">${logo}${brand}</a>
      <nav class="nav" aria-label="Main">
        ${NAV.map(([h, k, id]) => `<a href="${h}" data-nav="${id}" data-i18n="${k}"${current(id) ? ' aria-current="page"' : ''}></a>`).join('')}
      </nav>
      <div class="header-actions">
        <div class="lang" role="group" aria-label="Language">${LANGS.map(([c, s, n]) => `<button type="button" data-lang="${c}" title="${n}">${s}</button>`).join('')}</div>
        <a class="btn btn--red btn--sm" href="contact.html#quote" data-i18n="cta.headerQuote"></a>
        <button type="button" class="menu-btn" aria-expanded="false" aria-controls="mnav" data-i18n-aria="nav.menu"><span></span><span></span></button>
      </div>
    </div>
    <div class="mnav" id="mnav" hidden>
      <nav class="wrap" aria-label="Mobile">${NAV.map(([h, k, id]) => `<a href="${h}" data-i18n="${k}"${current(id) ? ' aria-current="page"' : ''}></a>`).join('')}</nav>
    </div>`;
  document.body.prepend(header);

  const skip = document.createElement('a');
  skip.className = 'skip'; skip.href = '#main'; skip.dataset.i18n = 'nav.skip';
  document.body.prepend(skip);

  const menuBtn = header.querySelector('.menu-btn'), mnav = header.querySelector('.mnav');
  menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', open); mnav.hidden = !open; document.body.classList.toggle('menu-open', open);
  });
  header.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Hours list (reused) ---------- */
  const hoursList = () => `<dl class="hours">
      <div><dt data-i18n="hours.wk"></dt><dd>${HOURS.weekdays}</dd></div>
      <div><dt data-i18n="hours.sat"></dt><dd>${HOURS.saturday}</dd></div>
      <div><dt data-i18n="hours.sun"></dt><dd data-i18n="hours.closed"></dd></div>
    </dl>`;

  const PAGE = document.body.dataset.page;

  /* ---------- Call to action (all pages except Home, which has its own in index.html, and Contact) ---------- */
  if (PAGE !== 'home' && PAGE !== 'contact') {
    const cta = document.createElement('section');
    cta.className = 'section cta';
    cta.setAttribute('aria-labelledby', 'cta-h');
    cta.innerHTML = `
      <div class="wrap"><div class="cta__panel">
        <div><h2 class="h-xl" id="cta-h"><span data-i18n="cta.h"></span> <span class="hl-red-lt" data-i18n="cta.h2"></span></h2><p class="lead" data-i18n="cta.p"></p></div>
        <button type="button" class="btn btn--red js-enquire" data-i18n="cta.enquire"></button>
      </div></div>`;
    // The product page re-renders <main>, so its CTA goes right after it instead of inside it.
    const main = document.querySelector('main');
    if (!main) document.body.append(cta);
    else if (main.hasAttribute('data-product-detail')) main.after(cta);
    else main.append(cta);
  }

  /* ---------- Get in touch: contact details listed (Home only; other pages show hours in the footer) ---------- */
  if (PAGE === 'home') {
    const touch = document.createElement('section');
    touch.className = 'touch';
    touch.setAttribute('aria-labelledby', 'touch-h');
    touch.innerHTML = `
      <div class="wrap">
        <div class="touch__head">
          <div><span class="label label--lg" data-i18n="touch.label"></span><h2 class="h-xl" id="touch-h"><span data-i18n="touch.h"></span> <span class="hl-red" data-i18n="touch.h2"></span></h2><p class="lead" data-i18n="touch.p"></p></div>
        </div>
        <div class="touch__grid">
          ${STORES.map((s) => `<div class="touch__col">
            <h3 data-i18n="${s.nameKey}"></h3><p class="touch__area" data-i18n="${s.areaKey}"></p>
            <dl>
              <div><dt data-i18n="contact.address"></dt><dd>${s.address}</dd></div>
              <div><dt data-i18n="contact.phone"></dt><dd><a href="https://wa.me/${s.wa}" target="_blank" rel="noopener">${s.phone}</a></dd></div>
              <div><dt data-i18n="contact.email"></dt><dd><a href="mailto:${s.email}">${s.email}</a></dd></div>
            </dl>
            <a class="link js-dir" data-store="${STORES.indexOf(s)}" href="${s.map}" target="_blank" rel="noopener" data-i18n="cta.directions"></a>
          </div>`).join('')}
          <div class="touch__col">
            <h3 data-i18n="hours.title"></h3><p class="touch__area" data-i18n="hours.both"></p>
            ${hoursList()}
            <p class="open-status js-open"></p>
          </div>
        </div>
      </div>`;
    document.body.append(touch);
  }

  /* ---------- Footer ---------- */
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="wrap footer-grid">
      <div class="footer-brand"><a class="brand" href="index.html">${logo}${brand}</a><p data-i18n="footer.tag"></p></div>
      <div><ul class="footer-links">${[HOME, ...NAV].map(([h, k]) => `<li><a href="${h}" data-i18n="${k}"></a></li>`).join('')}</ul></div>
      ${PAGE === 'home' ? '' : `<div class="footer-hours"><h4 data-i18n="hours.title"></h4><dl>
        <div><dt data-i18n="hours.wk"></dt><dd>${HOURS.weekdays}</dd></div>
        <div><dt data-i18n="hours.sat"></dt><dd>${HOURS.saturday}</dd></div>
        <div><dt data-i18n="hours.sun"></dt><dd data-i18n="hours.closed"></dd></div>
      </dl></div>`}
    </div>
    <div class="wrap footer-base"><span>© ${new Date().getFullYear()} Sin Aik Hardware Sdn Bhd (振益五金)</span><span data-i18n="footer.rights"></span></div>`;
  { footer.classList.add('has-bgword'); footer.insertAdjacentHTML('afterbegin', '<span class="bgword" aria-hidden="true">Sin Aik</span>'); }
  document.body.append(footer);

  /* ---------- WhatsApp symbol, floating button and store picker ---------- */
  const sprite = document.createElement('div');
  sprite.hidden = true;
  sprite.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg"><symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.4-.3Z"/></symbol></svg>';
  document.body.append(sprite);
  const fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'wa-fab js-wa'; fab.dataset.i18nAria = 'cta.whatsapp';
  fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
  document.body.append(fab);
  const dlg = document.createElement('dialog');
  dlg.className = 'wa-dialog';
  document.body.append(dlg);
  function openPicker(product) {
    const msg = product ? `${t('wa.msg')}: ${product}` : t('wa.msgGeneral');
    dlg.innerHTML = `
      <form method="dialog" class="wa-dialog__close"><button aria-label="${t('nav.close')}">×</button></form>
      <h2>${t('wa.title')}</h2><p class="muted">${t('wa.note')}</p>
      <div class="wa-dialog__opts">${STORES.map((s) => `<a class="wa-opt" href="https://wa.me/${s.wa}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">
        ${wa}<span><b>${t(s.nameKey)}</b><small>${t(s.areaKey)}<br><span class="nowrap">${s.phone}</span></small></span></a>`).join('')}</div>`;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  /* Home "Recent Work": start the card row centred so cards run off both edges */
  document.querySelectorAll('[data-zz]').forEach((zz) => {
    // start on the third photo, centred, so part of a card shows at each edge
    const centre = () => { const f = zz.children[Math.min(2, zz.children.length - 1)]; if (f) zz.scrollLeft = f.offsetLeft + f.offsetWidth / 2 - zz.clientWidth / 2; };
    if (document.readyState === 'complete') centre(); else window.addEventListener('load', centre, { once: true });
    // re-centre when the size changes (phone rotated, window resized) until the visitor swipes it themselves
    let touched = false;
    ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach((ev) => zz.addEventListener(ev, () => { touched = true; }, { passive: true }));
    if (window.ResizeObserver) new ResizeObserver(() => { if (!touched) centre(); }).observe(zz);

    // auto-slide: the row drifts slowly and continuously (no stop-start), looping forever. The photos
    // are copied so the row never runs out; the jump back is a whole number of sets with an even card
    // count, so the up/down stagger lines up and the jump can't be seen. Pauses on hover and while
    // swiping, picks up again a few seconds after, stops off-screen, and never runs for visitors who
    // ask for reduced motion.
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const originals = [...zz.children];
    const n = originals.length;
    if (n < 2) return;
    const jump = n % 2 ? 2 * n : n;
    for (let i = 0; i < jump; i++) {
      const c = originals[i % n].cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      zz.appendChild(c);
    }
    zz.classList.add('zz--drift');
    const kids = zz.children;
    const SPEED = 40; // pixels per second
    let hover = false, visible = false, holdUntil = 0, pos = null, last = 0;
    const frame = (now) => {
      const dt = last ? Math.min(now - last, 100) / 1000 : 0;
      last = now;
      if (!hover && visible && !document.hidden && Date.now() >= holdUntil) {
        if (pos === null || Math.abs(zz.scrollLeft - pos) > 2) pos = zz.scrollLeft; // visitor moved it
        const set = kids[jump].offsetLeft - kids[0].offsetLeft;
        pos += SPEED * dt;
        if (pos >= set) pos -= set;
        zz.scrollLeft = pos;
      } else pos = null;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    zz.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    zz.addEventListener('pointerleave', () => { hover = false; });
    const hold = () => { holdUntil = Date.now() + 3000; };
    ['pointerdown', 'wheel', 'touchstart', 'touchmove', 'keydown', 'focusin'].forEach((ev) => zz.addEventListener(ev, hold, { passive: true }));
    zz.addEventListener('scroll', () => { if (pos !== null && Math.abs(zz.scrollLeft - pos) > 2) hold(); }, { passive: true });
    if (window.IntersectionObserver) new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.1 }).observe(zz);
    else visible = true;
  });


  /* "Enquire Now": both stores, each with WhatsApp and Call */
  const phoneIco = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';
  function openEnquire() {
    dlg.innerHTML = `
      <form method="dialog" class="wa-dialog__close"><button aria-label="${t('nav.close')}">×</button></form>
      <h2>${t('enq.title')}</h2><p class="muted">${t('wa.note')}</p>
      <div class="enq">${STORES.map((s) => `<div class="enq__store"><b>${t(s.nameKey)}</b><small>${t(s.areaKey)} · <span class="nowrap">${s.phone}</span></small>
        <div class="enq__btns"><a class="btn btn--wa btn--sm" href="https://wa.me/${s.wa}?text=${encodeURIComponent(t('wa.msgGeneral'))}" target="_blank" rel="noopener">${wa}WhatsApp</a>
        <a class="btn btn--line btn--sm" href="tel:+${s.wa}">${phoneIco}${t('enq.call')}</a></div></div>`).join('')}</div>`;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  /* "Get directions": choose Google Maps or Waze (the link itself falls back to Google Maps) */
  const pinIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.6"/></svg>';
  const navIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 21 3l-8 18-2-8-8-2Z"/></svg>';
  function openDirections(s) {
    const apps = [['Google Maps', s.map, pinIco, 'dir-opt--g'], ['Waze', `https://waze.com/ul?ll=${s.lat},${s.lng}&navigate=yes`, navIco, 'dir-opt--w']];
    dlg.innerHTML = `
      <form method="dialog" class="wa-dialog__close"><button aria-label="${t('nav.close')}">×</button></form>
      <h2>${t('dir.title')}</h2><p class="muted">${t(s.nameKey)} · ${t(s.areaKey)}</p>
      <div class="wa-dialog__opts">${apps.map(([name, href, ico, cls]) => `<a class="wa-opt dir-opt ${cls}" href="${href}" target="_blank" rel="noopener"><span class="dir-opt__ico">${ico}</span><span><b>${name}</b><small>${t('dir.open')} ${name}</small></span></a>`).join('')}</div>`;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.js-dir');
    if (!b) return;
    e.preventDefault();
    openDirections(STORES[+b.dataset.store]);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.js-enquire')) return;
    e.preventDefault();
    openEnquire();
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.js-wa');
    if (!b) return;
    e.preventDefault();
    if (!mnav.hidden) menuBtn.click();
    openPicker(b.dataset.product || '');
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  /* ---------- Open / closed (Malaysia time) ---------- */
  function isOpen() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      const get = (k) => parts.find((p) => p.type === k).value;
      const d = get('weekday'), m = (+get('hour') % 24) * 60 + +get('minute');
      return d !== 'Sun' && m >= 510 && m < (d === 'Sat' ? 780 : 1050);
    } catch (e) { return null; }
  }
  function paintStatus() {
    const o = isOpen();
    document.querySelectorAll('.js-open').forEach((el) => {
      if (o === null) { el.hidden = true; return; }
      el.className = 'open-status js-open ' + (o ? 'is-open' : 'is-closed');
      el.textContent = t(o ? 'status.open' : 'status.closed');
    });
  }

  /* ---------- Product cards, shape strip, catalogue, footer categories ---------- */
  /* short (home Steel Shapes grid): name only, without "Mild Steel" (or the product's own `short` name), no grades */
  const card = (p, short) => `<a class="pcard" href="product.html?p=${p.slug}">
      <span class="pcard__icon">${window.saIcon(p.shape)}</span>
      <span class="pcard__body"><b>${short === true ? (p.short ? L(p.short) : L(p.name).replace(/^Mild Steel\s+/i, '').replace(/^软钢/, '')) : L(p.name)}</b></span></a>`;
  // bars and pipes use square crops framed around the product (assets/img/cards/); plates use the full photo, filled by CSS
  const photoSrc = (p, im) => `assets/img/${p.cat === 'plate' ? '' : 'cards/'}${im}.jpg`;
  const photoCard = (p) => `<a class="ppcard" href="product.html?p=${p.slug}">
      <span class="ppcard__img"><img src="${photoSrc(p, p.images[0])}" alt="" loading="lazy"></span>
      <span class="ppcard__body"><b>${L(p.name)}</b></span></a>`;
  window.SA.card = card;

  function renderGrids() {
    document.querySelectorAll('[data-products]').forEach((el) => {
      const list = el.dataset.products === 'featured'
        ? ['mild-steel-plate', 'round-bar', 'mild-steel-pipe', 'angle-bar', 'square-bar', 'beam', 'shs', 'rhs'].map((s) => P.find((p) => p.slug === s))
        : P;
      const featured = el.dataset.products === 'featured';
      el.innerHTML = list.map((p) => card(p, featured)).join('');
    });
    const shapes = document.querySelector('[data-shapes]');
    if (shapes) shapes.innerHTML = P.map((p) => `<a class="shape" href="product.html?p=${p.slug}"><span class="shape__icon">${window.saIcon(p.shape)}</span><span class="shape__name">${L(p.name)}</span></a>`).join('');
    const fc = document.querySelector('[data-footer-cats]');
    if (fc) fc.innerHTML = C.map((c) => `<li><a href="products.html#${c.id}">${L(c)}</a></li>`).join('');
    const filt = document.querySelector('[data-filter]'), cat = document.querySelector('[data-catalogue]');
    if (!filt || !cat) return;
    const active = filt.dataset.active || (C.some((c) => '#' + c.id === location.hash) ? location.hash.slice(1) : 'all');
    filt.innerHTML = [`<button type="button" data-cat="all">${t('filter.all')}</button>`]
      .concat(C.map((c) => `<button type="button" data-cat="${c.id}">${L(c)}</button>`)).join('');
    cat.innerHTML = C.map((c) => `<section class="cat-block" id="${c.id}" data-cat="${c.id}">
        <header class="cat-block__head"><h2>${L(c)}</h2><span class="cat-block__count">${P.filter((p) => p.cat === c.id).length}</span></header>
        <div class="ppgrid">${P.filter((p) => p.cat === c.id).map(photoCard).join('')}</div></section>`).join('');
    const apply = (c) => {
      filt.dataset.active = c;
      filt.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === c));
      cat.querySelectorAll('.cat-block').forEach((blk) => { blk.hidden = c !== 'all' && blk.dataset.cat !== c; });
      // "Find It by Shape" belongs to the All view only (owner's choice)
      const shapes = document.querySelector('.shapes-sec'); if (shapes) shapes.hidden = c !== 'all';
    };
    filt.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      apply(b.dataset.cat);   // the tabs sit right above the products, so no jump
    };
    apply(active);
  }

  /* ---------- Product detail ---------- */
  const points = (s) => `<ul class="points">${s.split(/,\s*|、/).map((a) => `<li>${a}</li>`).join('')}</ul>`;
  function renderProduct() {
    const root = document.querySelector('[data-product-detail]');
    if (!root) return;
    const p = P.find((x) => x.slug === new URLSearchParams(location.search).get('p'));
    if (!p) {
      root.innerHTML = `<section class="section"><div class="wrap" style="padding-top:var(--header)"><h1 class="h-lg">${t('p.notFound')}</h1><div class="btn-row"><a class="btn btn--dark" href="products.html">${t('p.back')}</a></div></div></section>`;
      return;
    }
    const cat = C.find((c) => c.id === p.cat);
    document.title = `${L(p.name)} | Sin Aik Hardware 振益五金`;
    /* Below the fold: grade / type / spec cards, then applications */
    const dl = (rows) => `<dl class="gcard__spec">${rows.filter((r) => r[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
    let specH = 'p.specs', cards;
    if (p.types) {
      specH = 'p.typesH';
      cards = p.types.map((ty) => `<article class="gcard">${ty.img ? `<div class="gcard__img"><img src="${photoSrc(p, ty.img)}" alt="${L(ty.name)}" loading="lazy"></div>` : ''}<h3>${L(ty.name)}</h3>${dl([[t('p.grade'), L(ty.grade)], [t('p.tech'), L(ty.tech)], [t('p.surface'), L(ty.surface)], [L(p.sizeLabel), ty.size]])}<p>${L(ty.desc)}</p><h4>${t('p.apps')}</h4>${points(L(ty.apps))}</article>`);
    } else if (p.variants) {
      specH = 'p.grades';
      cards = p.variants.map((v, i) => {
        const [, g, std] = v.grade.match(/^(.*?)(?: \((.*)\))?$/);
        return `<article class="gcard"><h3>${g}</h3><span class="gcard__tech">${L(v.tech)}</span>${dl([[t('p.standard'), std], [t('p.surface'), L(v.surface)], [L(p.sizeLabel), v.size]])}<p>${L(p.desc)[i]}</p></article>`;
      });
    } else {
      cards = [[t('p.grade'), L(p.grade)], [t('p.tech'), L(p.tech)], [t('p.surface'), L(p.surface)], [L(p.sizeLabel) || t('p.size'), p.size]].filter((r) => r[1]).map(([k, v]) => `<div class="gcard gcard--fact"><span>${k}</span><strong>${v}</strong></div>`);
    }
    const imgs = p.images;
    root.innerHTML = `
      <section class="pd"><div class="wrap pd__grid">
        <div class="pd__media">
          <div class="pd__main"><img src="${photoSrc(p, imgs[0])}" alt="${L(p.name)}" id="pdMain"></div>
          ${imgs.length > 1 ? `<div class="pd__thumbs">${imgs.map((im, i) => `<button type="button" data-img="${im}" aria-pressed="${i === 0}" aria-label="${p.imageLabels ? L(p.imageLabels[i]) : `${L(p.name)} ${i + 1}`}"><img src="${photoSrc(p, im)}" alt="">${p.imageLabels ? `<span>${L(p.imageLabels[i])}</span>` : ''}</button>`).join('')}</div>` : ''}
        </div>
        <div class="pd__info">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="products.html">${t('p.back')}</a><span>/</span><span>${L(cat)}</span></nav>
          <div class="pd__icon">${window.saIcon(p.shape)}</div>
          <h1>${L(p.name)}</h1>
          <p class="pd__alt">${L(p.alt)}</p>
          ${(p.intro ? [L(p.intro)] : L(p.desc)).map((d) => `<p class="pd__desc">${d}</p>`).join('')}
          <div class="pd__actions">
            <button type="button" class="btn btn--red js-wa" data-product="${L(p.name)}">${wa}${t('p.quote')}</button>
            <a class="link" href="contact.html?product=${p.slug}#quote">${t('p.form')}</a>
          </div>
        </div>
      </div></section>
      <section class="section pd__specs"><div class="wrap">
        <h2 class="h-lg">${t(specH)}</h2>
        <div class="gcards${p.types ? ' gcards--2' : cards.length === 4 ? ' gcards--4' : cards.length === 2 ? ' gcards--2' : ''}">${cards.join('')}</div>
        ${p.apps ? `<h2 class="pd__apps">${t('p.apps')}</h2>${points(L(p.apps))}` : ''}
        <a class="link pd__cut" href="services.html">${t('p.cutNote')}</a>
      </div></section>
      <section class="section section--plate measure">
        <div class="wrap measure__in">
          <div><span class="label">${t('measure.label')}</span><h2 class="h-lg">${t('measure.h')}</h2><p class="lead">${t('measure.p')}</p>
            <p class="measure__eg">${t('measure.eg')} ${window.saMeasureKeys(p.shape).map((k) => `<b>${t(k)}</b> mm`).join(' × ')}</p>
            </div>
          <figure class="measure__fig">${window.saMeasure(p.shape, t)}</figure>
        </div>
      </section>
      <section class="section">
        <div class="wrap"><div class="sec-head"><div><span class="label">${t('p.related')}</span><h2 class="h-lg">${L(cat)}</h2></div></div>
        <div class="pgrid">${P.filter((x) => x.cat === p.cat && x.slug !== p.slug).map(card).join('')}</div></div>
      </section>`;
    root.querySelectorAll('.pd__thumbs button').forEach((b) => b.addEventListener('click', () => {
      root.querySelector('#pdMain').src = photoSrc(p, b.dataset.img);
      root.querySelectorAll('.pd__thumbs button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    }));
  }

  /* ---------- Store cards with maps (contact page) ---------- */
  function renderStores() {
    document.querySelectorAll('[data-stores]').forEach((el) => {
      el.innerHTML = STORES.map((s) => `<article class="store">
        <div class="store__map"><a class="store__mapfallback" href="${s.map}" target="_blank" rel="noopener">Google Maps</a>
          <iframe title="${t(s.nameKey)} map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${s.lat},${s.lng}&z=16&output=embed"></iframe></div>
        <div class="store__body">
          <h3 data-i18n="${s.nameKey}"></h3><p class="store__area" data-i18n="${s.areaKey}"></p>
          <dl>
            <div><dt data-i18n="contact.address"></dt><dd>${s.address}</dd></div>
            <div><dt data-i18n="contact.phone"></dt><dd><a href="tel:+${s.wa}">${s.phone}</a></dd></div>
            <div><dt data-i18n="contact.email"></dt><dd><a href="mailto:${s.email}">${s.email}</a></dd></div>
          </dl>
          <div class="store__actions">
            <a class="btn btn--line btn--sm" href="tel:+${s.wa}">${phoneIco}${t('enq.call')}</a>
            <a class="btn btn--line btn--sm js-dir" data-store="${STORES.indexOf(s)}" href="${s.map}" target="_blank" rel="noopener" data-i18n="cta.directions"></a>
          </div>
        </div></article>`).join('');
    });
  }

  /* ---------- Quote form: builds a WhatsApp message, nothing is stored ---------- */
  const form = document.querySelector('#quote-form');
  function renderFormOptions() {
    if (!form) return;
    const sel = form.elements.product, keep = sel.value || new URLSearchParams(location.search).get('product') || '';
    sel.innerHTML = `<option value="">${t('form.pick')}</option>` + C.map((c) => `<optgroup label="${L(c)}">${P.filter((p) => p.cat === c.id).map((p) => `<option value="${p.slug}">${L(p.name)}</option>`).join('')}</optgroup>`).join('') + `<option value="other">${t('form.other')}</option>`;
    sel.value = keep;
    const cut = form.elements.cutting, keepCut = cut.value;
    cut.innerHTML = `<option value="">${t('form.noCut')}</option>` + ['m.laser', 'm.oxy', 'm.plasma', 'm.bandsaw'].map((k) => `<option value="${k}">${t(k)}</option>`).join('');
    cut.value = keepCut;
    form.querySelectorAll('[data-store-name]').forEach((el) => { el.textContent = t(el.dataset.storeName); });
  }
  if (form) {
    form.querySelector('[data-store-choices]').innerHTML = STORES.map((s, i) => `<label><input type="radio" name="store" value="${s.wa}"${i === 0 ? ' checked' : ''}><span data-store-name="${s.nameKey}"></span></label>`).join('');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = form.elements, v = (n) => (f[n].value || '').trim();
      const err = form.querySelector('.form__error');
      if (!v('name') || !v('product') || !v('size')) { err.hidden = false; err.textContent = t('form.required'); return; }
      err.hidden = true;
      const prod = v('product') === 'other' ? t('form.other') : L((P.find((p) => p.slug === v('product')) || {}).name);
      const lines = [t('form.intro'), ''].concat([
        `${t('form.name')}: ${v('name')}`,
        v('company') && `${t('form.company').replace(/\s*[(（].*$/, '')}: ${v('company')}`,
        `${t('form.product')}: ${prod}`,
        `${t('form.size')}: ${v('size')}`,
        v('quantity') && `${t('form.qty').replace(/\s*[(（].*$/, '')}: ${v('quantity')}`,
        v('cutting') && `${t('form.cut').replace(/\s*[(（].*$/, '')}: ${t(v('cutting'))}`,
        v('notes') && `${t('form.notes').replace(/\s*[(（].*$/, '')}: ${v('notes')}`].filter(Boolean));
      const store = form.querySelector('input[name="store"]:checked').value;
      window.open(`https://wa.me/${store}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    });
  }

  /* ---------- Cutting Services tabs: one method (or Custom Cutting) at a time; no "All" (owner's choice) ---------- */
  const svcTabs = document.querySelector('[data-svc-tabs]');
  if (svcTabs) {
    const TABS = [['laser', 'tab.laser'], ['oxy', 'tab.oxy'], ['plasma', 'tab.plasma'], ['bandsaw', 'tab.bandsaw'], ['custom', 'custom.label']];
    const methods = document.querySelector('#methods'), guide = document.querySelector('#guide'), custom = document.querySelector('#custom');
    const pick = (id) => {
      svcTabs.dataset.active = id;
      svcTabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tab === id));
      const isCustom = id === 'custom';
      methods.hidden = isCustom; if (guide) guide.hidden = isCustom; custom.hidden = !isCustom;
      methods.querySelectorAll('.svc').forEach((a) => { a.hidden = a.id !== id; });
    };
    const renderSvcTabs = () => {
      svcTabs.innerHTML = TABS.map(([id, k]) => `<button type="button" data-tab="${id}">${t(k)}</button>`).join('');
      const fromHash = TABS.some(([id]) => '#' + id === location.hash) ? location.hash.slice(1) : null;
      pick(svcTabs.dataset.active || fromHash || 'laser');
    };
    svcTabs.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      pick(b.dataset.tab);
      history.replaceState(null, '', '#' + b.dataset.tab);
    });
    renderSvcTabs();
    document.addEventListener('sa:lang', renderSvcTabs);
    // arriving from Home's "What We Do" cards (services.html#plasma …): show that tab, keep the tabs in view
    if (TABS.some(([id]) => '#' + id === location.hash)) {
      const toTabs = () => scrollTo({ top: svcTabs.getBoundingClientRect().top + scrollY - 110, behavior: 'instant' });
      addEventListener('load', () => { toTabs(); setTimeout(toTabs, 60); }, { once: true });   // after the browser's own jump to #id
    }
  }

  /* ---------- Icons placed by attribute ---------- */
  document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = window.saIcon(el.dataset.icon); });

  function renderAll() { renderGrids(); renderProduct(); renderStores(); renderFormOptions(); applyText(); paintStatus(); }
  document.addEventListener('sa:lang', renderAll);
  setLang(lang);
  setInterval(paintStatus, 60000);
  /* Content is injected by JS, so re-apply #anchor links (e.g. contact.html#quote) once it is in place. */
  if (location.hash.length > 1) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) addEventListener('load', () => target.scrollIntoView({ block: 'start' }), { once: true });
  }
})();
