/* Kalite Teşkilatı — arayüz: hiyerarşi şeması, makam ayrıntısı, makam listesi, sevk onay akışı, ayarlar.
   Veri: yalnız görevli/vekil adları ve notlar kullanıcıya aittir (kadro kayıtları: {id, ad, vekil, not:{tr,en,ar}, updatedAt}).
   Makam tanımları veri.js'te, metinler metin.js'te. Kayıtlar localStorage (fc.kt.durum) + diskte (kabuk: kadro.json) tutulur.
   Birleştirme her kaynakta aynıdır (GitHub, Wi-Fi, yedek): FC.lanMerge — hiçbir kayıt silinmez, üstüne yazılmaz; kaybeden hal
   "çakışma yedekleri"ne düşer. Diğer modüller (esitle.js, wifi.js, danisman.js, kabuk.js) window.KT üzerinden bağlanır. */
(function () {
  'use strict';
  var V = window.KT_VERI, ui = FC.ui, el = ui.el, esc = ui.esc, icon = ui.icon;
  function t(k, v) { return FC.t(k, v); }
  var host = window.electronAPI || null;
  var KEY = 'kt.durum';
  var S = { v: 1, kadro: [], cakisma: [], ayar: {} };
  var page = 'sema', secili = 'uoy', araMetin = '';
  var byId = {};
  V.MAKAMLAR.forEach(function (m) { byId[m.id] = m; });
  var subs = [];
  var $ = function (id) { return document.getElementById(id); };

  Object.assign(ui.icons, {
    agac: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    yasak: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    dil: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    note: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>'
  });

  /* ---------------- yardımcılar ---------------- */
  function lang() { return FC.i18n.lang(); }
  function L(x) { if (!x) return ''; var l = lang(); return x[l] || x.tr || ''; }
  function now() { return new Date().toISOString(); }
  function kids(id) { return V.MAKAMLAR.filter(function (m) { return m.ust === id; }); }
  function ham(id) { for (var i = 0; i < S.kadro.length; i++) if (S.kadro[i].id === id) return S.kadro[i]; return null; }
  function kayit(id) { var r = ham(id); return r && !r.deleted ? r : null; }
  function kisi(id) {
    var m = byId[id], r = kayit(id);
    if (r) return { ad: r.ad || '', vekil: r.vekil || '', ornek: false };
    if (S.ayar.ornekYok || !m || !m.ornek) return { ad: '', vekil: '', ornek: false };
    return { ad: m.ornek, vekil: '', ornek: true };
  }
  function tarih(iso) { try { return new Date(iso).toLocaleString(FC.i18n.locale ? FC.i18n.locale() : undefined, { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return String(iso || ''); } }
  function cihaz() { return (S.ayar.cihaz || (host && host.computer) || 'bilgisayar'); }

  /* ---------------- saklama ---------------- */
  var saveT = null;
  function persist() {
    FC.storage.set(KEY, S);
    if (host && host.saveData) { clearTimeout(saveT); saveT = setTimeout(function () { try { host.saveData(JSON.stringify(S)); } catch (e) { } }, 250); }
  }
  function changed(kind) { persist(); subs.forEach(function (f) { try { f(kind); } catch (e) { } }); }
  function normalize(o) {
    o = o && typeof o === 'object' ? o : {};
    return {
      v: 1,
      kadro: Array.isArray(o.kadro) ? o.kadro.filter(function (r) { return r && byId[r.id]; }) : [],
      cakisma: Array.isArray(o.cakisma) ? o.cakisma.slice(-50) : [],
      ayar: o.ayar && typeof o.ayar === 'object' ? o.ayar : {}
    };
  }
  async function load() {
    var mem = FC.storage.get(KEY, null), disk = null;
    if (host && host.loadData) { try { var s = await host.loadData(); if (s) disk = JSON.parse(s); } catch (e) { disk = null; } }
    S = normalize(disk || mem);
    if (!disk && mem) persist();
  }
  /* kayıt yaz: yeni tarihle; silinmiş işareti kalkar */
  function yaz(id, patch) {
    if (!byId[id]) return;
    var r = ham(id);
    if (!r) { r = { id: id, ad: '', vekil: '', not: {} }; S.kadro.push(r); }
    delete r.deleted; delete r.deletedAt; delete r.archived; delete r.archivedAt;
    Object.keys(patch).forEach(function (k) { r[k] = patch[k]; });
    r.updatedAt = now();
    changed('kadro');
  }
  /* uzak kayıtları yerele birleştir (GitHub, Wi-Fi, yedek). Döner {added, updated, conflicts} */
  function birlestir(uzak, kaynak) {
    var res = { added: 0, updated: 0, conflicts: 0 };
    if (!Array.isArray(uzak)) return res;
    uzak = uzak.filter(function (r) { return r && byId[r.id]; });
    if (!uzak.length) return res;
    var lm = {}; S.kadro.forEach(function (r) { lm[r.id] = r; });
    var r = FC.lanMerge.merge(S.kadro, uzak);
    r.records.forEach(function (x) { var cur = lm[x.id]; if (!cur) res.added++; else if (FC.lanMerge.canon(cur) !== FC.lanMerge.canon(x)) res.updated++; });
    r.conflicts.forEach(function (c) { S.cakisma.push({ id: c.id, zaman: now(), kaynak: kaynak, kayip: c.lost, kalan: c.keptFrom }); res.conflicts++; });
    var out = r.records.slice(), have = {}; out.forEach(function (x) { have[x.id] = 1; });
    S.kadro.concat(uzak).forEach(function (x) { if (x.deleted && !have[x.id]) { out.push(x); have[x.id] = 1; } });   // silme işaretleri saklanır
    S.kadro = out; S.cakisma = S.cakisma.slice(-50);
    if (res.added || res.updated || res.conflicts) { changed('birlesim'); render(); }
    return res;
  }
  function ayarYaz(patch) { Object.keys(patch).forEach(function (k) { if (patch[k] === null) delete S.ayar[k]; else S.ayar[k] = patch[k]; }); persist(); }

  /* ---------------- kabuk ---------------- */
  var NAV = [['sema', 'agac'], ['makamlar', 'users'], ['akis', 'route'], ['danisman', 'sparkles'], ['ayarlar', 'settings']];
  function renderNav() {
    var nav = $('nav'); if (!nav) return;
    nav.innerHTML = '';
    NAV.forEach(function (n) {
      nav.appendChild(el('button.nav-item' + (n[0] === page ? '.active' : ''), { type: 'button', 'data-page': n[0], 'data-fc-track': 'kt.nav.' + n[0], html: icon(n[1]) + '<span>' + esc(t('kt.nav.' + n[0])) + '</span>', onclick: function () { go(n[0]); } }));
    });
    var bn = $('brandName'), bt = $('brandTag');
    if (bn) bn.textContent = t('kt.app'); if (bt) bt.textContent = t('kt.tag');
    document.title = t('kt.app');
  }
  function go(p, o) { page = p; if (o && o.sec) secili = o.sec; renderNav(); render(); }
  function render() {
    var c = $('content'); if (!c) return;
    var kurul = V.MAKAMLAR.filter(function (m) { return m.tur === 'kurul'; }).length;
    var alt = { sema: t('kt.sema.sub'), makamlar: t('kt.l.sub', { n: V.MAKAMLAR.length - kurul, k: kurul }), akis: t('kt.a.sub'), danisman: t('kt.dn.sub'), ayarlar: '' };
    $('pageTitle').textContent = t('kt.nav.' + page);
    $('pageSub').textContent = alt[page] || '';
    c.innerHTML = ''; c.className = 'content kt-p-' + page; c.scrollTop = 0;
    ({ sema: pSema, makamlar: pMakamlar, akis: pAkis, danisman: pDanisman, ayarlar: pAyarlar })[page](c);
  }

  /* ---------------- şema ---------------- */
  function kutu(m) {
    var k = kisi(m.id);
    var alt = m.tur === 'kurul' ? el('span.kt-b-kisi', { text: L(m.alt) })
      : el('span.kt-b-kisi' + (k.ad ? '' : '.bos'), null, [k.ad || t('kt.atanmadi'), k.ornek ? el('em', { text: t('kt.ornek') }) : null]);
    return el('button.kt-box.kol-' + m.kol + (m.ana ? '.ana' : '') + (m.tur === 'kurul' ? '.kurul' : '') + (secili === m.id ? '.secili' : ''),
      { type: 'button', 'data-id': m.id, 'data-fc-track': 'kt.kutu', 'aria-pressed': String(secili === m.id), onclick: function () { sec(m.id); } },
      [el('span.kt-b-ad', { text: L(m.ad) }), alt]);
  }
  function dal(id) {
    var c = kids(id);
    return c.length ? el('ul.kt-kids', null, c.map(function (m) { return el('li', null, [kutu(m), dal(m.id)]); })) : null;
  }
  function cizSema(hostEl) {
    hostEl.innerHTML = '';
    var legend = el('div.kt-legend', null, Object.keys(V.KOLLAR).map(function (k) { return el('span.kt-leg.kol-' + k, null, [el('i'), L(V.KOLLAR[k])]); })
      .concat([el('span.kt-leg.ana', null, [el('i'), t('kt.odak')]), el('span.kt-leg.kurul', null, [el('i'), t('kt.kurul')])]));
    var chart = el('div.kt-chart', { role: 'tree' }, [
      el('div.kt-root', null, [kutu(byId.gm)]),
      el('div.kt-cols', null, kids('gm').map(function (m) { return el('div.kt-col', null, [kutu(m), dal(m.id)]); }))
    ]);
    hostEl.appendChild(legend); hostEl.appendChild(chart);
    sigdir();
  }
  /* şemayı kullanılabilir genişliğe sığdır (dar ekranda küçülür; 0,72'nin altına inmez, gerisi yatay kaydırma) */
  function sigdir() {
    var w = $('ktSema'), ch = w && w.querySelector('.kt-chart'); if (!ch) return;
    var z = Math.max(0.72, Math.min(1, (w.clientWidth - 10) / 800));
    if (Math.abs((parseFloat(ch.style.zoom) || 1) - z) > 0.01) ch.style.zoom = String(Math.round(z * 100) / 100);
  }
  function sec(id) {
    secili = id;
    if (page !== 'sema') { go('sema'); return; }
    var w = $('ktSema'), d = $('ktDetay');
    if (w) cizSema(w);
    if (d) { d.innerHTML = ''; d.appendChild(detay(id)); d.scrollTop = 0; }
  }
  function pSema(c) {
    var w = el('div.kt-chart-wrap', { id: 'ktSema' }), d = el('aside.kt-detail', { id: 'ktDetay' });
    d.appendChild(detay(secili));
    c.appendChild(el('div.kt-split', null, [w, d]));
    cizSema(w);
    if (window.ResizeObserver) new ResizeObserver(sigdir).observe(w);
  }

  /* ---------------- makam ayrıntısı ---------------- */
  function cip(id, ek) {
    var m = byId[id]; if (!m) return null;
    return el('button.kt-chip.kol-' + m.kol, { type: 'button', 'data-fc-track': 'kt.cip', onclick: function () { sec(id); } }, [L(m.ad), ek ? el('small', { text: ' · ' + ek }) : null]);
  }
  function bolum(baslik, ic, kids_, cls) {
    return el('section.kt-sec' + (cls ? '.' + cls : ''), null, [el('h4', { html: icon(ic) + '<span>' + esc(baslik) + '</span>' })].concat(kids_));
  }
  function liste(arr, cls) { return el('ul.kt-ul' + (cls ? '.' + cls : ''), null, (arr || []).map(function (x) { return el('li', { text: L(x) }); })); }
  function detay(id) {
    var d = el('div.kt-d');
    var m = id && byId[id];
    if (!m) {
      d.appendChild(el('div.kt-empty', null, [el('div.kt-empty-ic', { html: icon('agac') }), el('h3', { text: t('kt.d.sec') }), el('p.muted', { text: t('kt.d.secM') })]));
      return d;
    }
    var k = kisi(id), r = kayit(id);
    d.appendChild(el('header.kt-d-head.kol-' + m.kol, null, [
      el('div.kt-d-badges', null, [el('span.badge', { text: L(V.KOLLAR[m.kol]) }), m.ana ? el('span.badge.kt-ana', { text: t('kt.odak') }) : null, m.tur === 'kurul' ? el('span.badge', { text: t('kt.kurul') }) : null]),
      el('h2', { text: L(m.ad) }),
      el('p.muted', { text: L(m.alt) + (m.diger ? ' · ' + t('kt.d.diger') + ': ' + L(m.diger) : '') }),
      el('button.icon-btn.kt-d-x', { type: 'button', 'aria-label': t('kt.d.kapat'), title: t('kt.d.kapat'), html: icon('x'), onclick: function () { sec(null); } })
    ]));
    if (m.ozet) d.appendChild(el('p.kt-ozet', { text: L(m.ozet) }));

    /* görevli + vekil */
    if (m.tur === 'makam') {
      var iAd = el('input', { type: 'text', value: k.ornek ? '' : k.ad, placeholder: k.ornek ? k.ad + ' (' + t('kt.ornek') + ')' : t('kt.d.adPh'), autocomplete: 'off', dir: 'auto' });
      var iVek = el('input', { type: 'text', value: k.vekil, placeholder: t('kt.d.adPh'), autocomplete: 'off', dir: 'auto' });
      var kaydet = function () {
        var ad = iAd.value.trim(), vek = iVek.value.trim(), cur = kayit(id);
        if (!cur && !ad && !vek) return;
        if (cur && (cur.ad || '') === ad && (cur.vekil || '') === vek) return;
        yaz(id, { ad: ad, vekil: vek });
        var w = $('ktSema'); if (w) cizSema(w);
        ui.toast(t('kt.d.kaydedildi'));
      };
      iAd.addEventListener('change', kaydet); iVek.addEventListener('change', kaydet);
      [iAd, iVek].forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); i.blur(); } }); });
      d.appendChild(el('div.kt-kisi', null, [
        el('label.field', null, [el('span.field-label', { text: t('kt.d.gorevli') }), iAd]),
        el('label.field', null, [el('span.field-label', { text: t('kt.d.vekil') }), iVek])
      ]));
    }

    /* bağlılık */
    var ustKids = [el('div.kt-rel-row', null, [el('span.kt-rel-l', { text: t('kt.d.bagli') }), m.ust ? cip(m.ust) : el('span.muted', { text: t('kt.d.enust') })])];
    var alts = kids(id);
    if (alts.length) ustKids.push(el('div.kt-rel-row', null, [el('span.kt-rel-l', { text: t('kt.d.baglilar') }), el('div.kt-chips', null, alts.map(function (x) { return cip(x.id); }))]));
    if (m.uyeler) ustKids.push(el('div.kt-rel-row', null, [el('span.kt-rel-l', { text: t('kt.d.uyeler') }), el('div.kt-chips', null, m.uyeler.map(function (u, i) { return cip(u, i === 0 ? t('kt.d.baskan') : ''); }).concat(m.sekreter ? [cip(m.sekreter, t('kt.d.sekreter'))] : []))]));
    d.appendChild(el('section.kt-sec.kt-bag', null, ustKids));

    d.appendChild(bolum(t('kt.d.gorev'), 'check', [liste(m.gorev, 'sayili')]));
    d.appendChild(bolum(t('kt.d.yetki'), 'key', [liste(m.yetki)], 'yetki'));
    d.appendChild(bolum(t('kt.d.sinir'), 'yasak', [liste(m.sinir)], 'sinir'));
    d.appendChild(bolum(t('kt.d.iliski'), 'link', [el('ul.kt-iliski', null, (m.iliski || []).map(function (x) { return el('li', null, [cip(x.kim), el('span', { text: L(x.m) })]); }))]));
    if (m.yapar) d.appendChild(el('div.kt-yy', null, [bolum(t('kt.d.yapar'), 'check', [liste(m.yapar)], 'yapar'), bolum(t('kt.d.yapmaz'), 'x', [liste(m.yapmaz)], 'yapmaz')]));

    /* not (kullanıcının kendi metni) + üç dile çeviri */
    var ta = el('textarea', { rows: '3', placeholder: t('kt.d.notPh'), dir: 'auto' });
    ta.value = (r && r.not && r.not[lang()]) || '';
    var durum = el('span.kt-status.muted');
    ta.addEventListener('change', function () {
      var cur = kayit(id), n = Object.assign({}, cur && cur.not || {}), v = ta.value.trim();
      if ((n[lang()] || '') === v) return;
      n[lang()] = v; yaz(id, { not: n }); ui.toast(t('kt.d.kaydedildi'));
    });
    var cevirB = el('button.btn.small', { type: 'button', 'data-fc-track': 'kt.cevir', html: icon('dil') + esc(t('kt.d.cevir')) });
    cevirB.addEventListener('click', async function () {
      var metin = ta.value.trim(); if (!metin || !KT.cevir) return;
      var kaynak = lang(), hedefler = FC.i18n.langs.filter(function (x) { return x !== kaynak; });
      cevirB.disabled = true; durum.textContent = t('kt.d.ceviriliyor');
      var cur = kayit(id), n = Object.assign({}, cur && cur.not || {}); n[kaynak] = metin;
      try {
        var motor = '';
        for (var i = 0; i < hedefler.length; i++) { var c = await KT.cevir(metin, kaynak, hedefler[i]); n[hedefler[i]] = c.text; motor = c.engine || motor; }
        yaz(id, { not: n }); durum.textContent = t('kt.d.cevrildi', { e: motor });
      } catch (e) { durum.textContent = ''; ui.toast(t('kt.d.ceviriYok'), 'error', 7000); }
      cevirB.disabled = false;
    });
    d.appendChild(bolum(t('kt.d.not'), 'note', [ta, el('div.kt-row', null, [cevirB, durum])], 'not'));
    return d;
  }

  /* ---------------- makam listesi ---------------- */
  function pMakamlar(c) {
    var ara = el('input.kt-ara', { type: 'search', placeholder: t('kt.l.ara'), value: araMetin, dir: 'auto' });
    var tb = el('tbody');
    function ciz() {
      var q = araMetin.toLocaleLowerCase(lang());
      tb.innerHTML = '';
      var n = 0;
      V.MAKAMLAR.forEach(function (m) {
        var k = kisi(m.id), ust = m.ust ? L(byId[m.ust].ad) : t('kt.d.enust');
        var hay = [L(m.ad), L(m.alt), L(V.KOLLAR[m.kol]), k.ad, k.vekil, ust].join(' ').toLocaleLowerCase(lang());
        if (q && hay.indexOf(q) < 0) return;
        n++;
        tb.appendChild(el('tr', { tabindex: '0', 'data-id': m.id, onclick: function () { go('sema', { sec: m.id }); }, onkeydown: function (e) { if (e.key === 'Enter') go('sema', { sec: m.id }); } }, [
          el('td', null, [el('b', { text: L(m.ad) }), m.ana ? el('span.badge.kt-ana', { text: t('kt.odak') }) : null, m.tur === 'kurul' ? el('span.badge', { text: t('kt.kurul') }) : null, el('div.muted', { text: L(m.alt) })]),
          el('td', null, [el('span.kt-dot.kol-' + m.kol), L(V.KOLLAR[m.kol])]),
          el('td', { text: ust }),
          el('td', null, m.tur === 'kurul' ? [el('span.muted', { text: m.uyeler.map(function (u) { return L(byId[u].ad); }).join(', ') })] : [k.ad || el('span.muted', { text: t('kt.atanmadi') }), k.ornek ? el('em.kt-ornek', { text: t('kt.ornek') }) : null]),
          el('td', { text: k.vekil || '' })
        ]));
      });
      if (!n) tb.appendChild(el('tr.kt-bos', null, [el('td', { colspan: '5', text: t('kt.l.bos') })]));
    }
    ara.addEventListener('input', function () { araMetin = ara.value.trim(); ciz(); });
    var yazdir = el('button.btn.small', { type: 'button', 'data-fc-track': 'kt.yazdir', html: icon('printer') + esc(t('kt.l.yazdir')), onclick: function () { if (host && host.print) host.print(); else window.print(); } });
    c.appendChild(el('div.kt-toolbar', null, [el('div.kt-ara-wrap', { html: icon('search') }, [ara]), yazdir]));
    c.appendChild(el('div.card.kt-table-card', null, [el('table.kt-table', null, [
      el('thead', null, [el('tr', null, ['kt.l.makam', 'kt.l.kol', 'kt.d.bagli', 'kt.d.gorevli', 'kt.d.vekil'].map(function (k) { return el('th', { text: t(k) }); }))]), tb
    ])]));
    ciz();
  }

  /* ---------------- sevk onay akışı ---------------- */
  function pAkis(c) {
    var ol = el('ol.kt-akis');
    V.AKIS.forEach(function (a, i) {
      ol.appendChild(el('li' + (a.anahtar ? '.anahtar' : ''), null, [
        el('span.kt-no', { text: String(i + 1) }),
        el('div.kt-akis-ic', null, [
          el('h4', null, [L(a.ad), a.anahtar ? el('span.badge.kt-ana', { html: icon('key') + esc(t('kt.a.anahtar' + a.anahtar)) }) : null]),
          el('p', { text: L(a.m) }),
          el('div.kt-chips', null, a.kim.map(function (k) { return cip(k); }))
        ])
      ]));
    });
    var iki = el('section.card', null, [el('h3.card-title', { html: icon('key') + '<span>' + esc(t('kt.a.iki')) + '</span>' }), el('p.card-desc', { text: t('kt.a.ikiM') }),
      el('div.notice', null, [el('span', { html: icon('alert') }), el('span', null, [el('b', { text: t('kt.a.ret') + ': ' }), L(V.AKIS_RET)])])]);
    var ilke = el('section.card', null, [el('h3.card-title', { html: icon('shield') + '<span>' + esc(t('kt.a.ilkeler')) + '</span>' }),
      el('ol.kt-ilke', null, V.ILKELER.map(function (x) { return el('li', null, [el('b', { text: L(x.ad) + '. ' }), L(x.m)]); }))]);
    c.appendChild(el('div.kt-akis-grid', null, [el('section.card', null, [ol]), el('div.kt-akis-yan', null, [iki, ilke])]));
  }

  /* ---------------- danışman / ayarlar (modüller doldurur) ---------------- */
  function pDanisman(c) { if (KT.danisman) KT.danisman.page(c); }
  function veriKart() {
    var c = ui.card({ key: 'kt-veri', title: t('kt.v.title'), icon: 'save', desc: t('kt.v.desc') });
    var yedek = el('button.btn.small', { type: 'button', html: icon('save') + esc(t('kt.v.yedek')), onclick: function () {
      var veri = JSON.stringify({ uygulama: 'kalite-teskilati', surum: 1, zaman: now(), kadro: S.kadro }, null, 1);
      var ad = 'kalite-teskilati-yedek-' + now().slice(0, 10) + '.json';
      if (host && host.saveFile) host.saveFile({ name: ad, text: veri, filters: [{ name: 'JSON', extensions: ['json'] }] });
      else { var a = el('a', { href: URL.createObjectURL(new Blob([veri], { type: 'application/json' })), download: ad }); document.body.appendChild(a); a.click(); a.remove(); }
    } });
    var oku = function (txt) { try { var o = JSON.parse(txt), r = birlestir(o && o.kadro, t('kt.v.yedek')); ui.toast(t('kt.v.yuklendi', { a: r.added, u: r.updated })); render(); } catch (e) { ui.toast(t('kt.v.hata'), 'error'); } };
    var yukle = el('button.btn.small', { type: 'button', html: icon('upload') + esc(t('kt.v.yukle')), onclick: async function () {
      if (host && host.openFile) { var f = await host.openFile({ filters: [{ name: 'JSON', extensions: ['json'] }] }); if (f && f.text != null) oku(f.text); return; }
      var inp = el('input', { type: 'file', accept: '.json,application/json' });
      inp.addEventListener('change', function () { var f = inp.files && inp.files[0]; if (!f) return; f.text().then(oku, function () { ui.toast(t('kt.v.hata'), 'error'); }); });
      inp.click();
    } });
    var ornek = el('button.btn.small.ghost', { type: 'button', text: t(S.ayar.ornekYok ? 'kt.v.ornekGoster' : 'kt.v.ornekSil'), onclick: function () { ayarYaz({ ornekYok: S.ayar.ornekYok ? null : true }); render(); } });
    c.appendChild(el('div.kt-row', null, [yedek, yukle, ornek]));
    if (S.cakisma.length) {
      c.appendChild(el('h4.kt-alt', { text: t('kt.sy.cakisma', { n: S.cakisma.length }) }));
      c.appendChild(el('p.card-desc', { text: t('kt.sy.cakismaM') }));
      c.appendChild(el('ul.fc-list', null, S.cakisma.slice().reverse().slice(0, 12).map(function (x) {
        var m = byId[x.id], kp = x.kayip || {};
        return el('li', null, [
          el('span', null, [el('b', { text: m ? L(m.ad) : x.id }), ' — ' + (kp.ad || t('kt.atanmadi')) + (kp.vekil ? ' / ' + kp.vekil : ''), el('small.muted', { text: ' · ' + (x.kaynak || '') + ' · ' + tarih(x.zaman) })]),
          el('button.btn.small', { type: 'button', text: t('kt.sy.geri'), onclick: function () {
            yaz(x.id, { ad: kp.ad || '', vekil: kp.vekil || '', not: kp.not || {} });
            S.cakisma = S.cakisma.filter(function (y) { return y !== x; }); persist();
            ui.toast(t('kt.sy.geriAlindi')); render();
          } })
        ]);
      })));
    }
    return c;
  }
  function pAyarlar(c) {
    var grid = el('div.settings-grid'); c.appendChild(grid);
    var cards = [];
    if (KT.esitle) cards.push(KT.esitle.card());
    if (KT.wifi) cards.push(KT.wifi.card());
    if (KT.danisman) cards.push(KT.danisman.card());
    try {
      if (window.FCYZ && FCYZ.available()) {   // çevrimdışı çeviri paketleri (TranslateGemma / NLLB) — ortak çekirdeğin kartı, çekirdek görünümünde çerçevelenir
        var yz = ui.card({ key: 'kt-yz', title: t('kt.yz.title'), icon: 'zap' });
        yz.appendChild(FCYZ.card({ lang: lang(), packs: ['llm', 'mt'] }));
        cards.push(yz);
      }
    } catch (e) { }
    cards.push(veriKart());
    if (KT.kabuk) KT.kabuk.buildSettings(grid, cards);
  }

  FC.i18n.onChange(function () { renderNav(); render(); });

  window.KT = {
    V: V, byId: byId, L: L, t: t, lang: lang, now: now, tarih: tarih, cihaz: cihaz,
    kadro: function () { return S.kadro; }, ayar: function () { return S.ayar; }, ayarYaz: ayarYaz,
    kisi: kisi, kayit: kayit, yaz: yaz, birlestir: birlestir, kids: kids,
    onChange: function (f) { subs.push(f); }, load: load, render: render, renderNav: renderNav, go: go, sec: sec,
    sayfa: function () { return page; }, cip: cip, host: host
  };
})();
