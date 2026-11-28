/* Kalite Teşkilatı — Danışman (soru-cevap) ve çeviri.
   Çevrim içi: kullanıcının KENDİ yapay zekâ anahtarı (FC.storage 'ai' = {provider, key, model}; ilk açılış rehberi ve Ayarlar →
   Danışman kartı aynı kaydı kullanır). Program sahibinin kotası hiç kullanılmaz. Sağlayıcıya yalnız makam tanımları ve soru gider;
   görevli/vekil adları ve notlar GÖNDERİLMEZ (çeviride yalnız çevrilecek not metni gider).
   Çevrim dışı (anahtar ya da internet yoksa, istek başarısız olursa): yerleşik danışman makam tanımlarından yanıt üretir.
   Çeviri sırası: çevrim içi yapay zekâ → çevrimdışı paket (FCYZ: TranslateGemma / NLLB); terimler her ikisinde de sözlükten zorunlu. */
(function () {
  'use strict';
  var K = window.KT, V = K.V, ui = FC.ui, el = ui.el, esc = ui.esc, icon = ui.icon, t = K.t;
  var CHAT = 'kt.sohbet', MAX_KEEP = 40, MAX_TURNS = 8;
  var GEMINI_MODELS = ['gemini-flash-latest', 'gemini-flash-lite-latest'];
  var PROV = {
    gemini: { ad: 'Google Gemini', url: 'https://aistudio.google.com/app/apikey' },
    openai: { ad: 'OpenAI', url: 'https://platform.openai.com/api-keys' },
    anthropic: { ad: 'Anthropic Claude', url: 'https://console.anthropic.com/settings/keys' },
    groq: { ad: 'Groq', url: 'https://console.groq.com/keys' }
  };
  var DIL = { tr: 'Turkish', en: 'English', ar: 'Arabic' };
  var ETIKET = {
    tr: { ust: 'Bağlı olduğu', alt: 'Bağlı makamlar', gorev: 'Görevleri', yetki: 'Yetkileri', sinir: 'Yetki sınırları', iliski: 'İlişkileri', akis: 'Sevk onay akışı', ilke: 'İlkeler', uye: 'Üyeler', yok: 'En üst makam' },
    en: { ust: 'Reports to', alt: 'Direct reports', gorev: 'Duties', yetki: 'Authority', sinir: 'Limits of authority', iliski: 'Relations', akis: 'Release flow', ilke: 'Principles', uye: 'Members', yok: 'Top position' },
    ar: { ust: 'يتبع لـ', alt: 'المناصب التابعة', gorev: 'المهام', yetki: 'الصلاحيات', sinir: 'حدود الصلاحية', iliski: 'العلاقات', akis: 'مسار اعتماد التسليم', ilke: 'المبادئ', uye: 'الأعضاء', yok: 'أعلى منصب' }
  };
  /* çeviri terim sözlüğü (tr, en, ar) — makam adları ayrıca eklenir */
  var TERIM = [
    ['Uygunluk Belgesi', 'Certificate of Conformity', 'شهادة المطابقة'], ['sevk emri', 'delivery order', 'أمر التسليم'],
    ['karantina deposu', 'quarantine store', 'مستودع الموقوفات'], ['değişim deposu', 'finished goods store', 'المستودع التبادلي'],
    ['uygunsuzluk raporu', 'nonconformance report', 'تقرير عدم المطابقة'], ['şartlı kabul', 'concession', 'القبول المشروط'],
    ['iş takip kartı', 'route card', 'بطاقة متابعة العمل'], ['seri numarası', 'serial number', 'الرقم التسلسلي'],
    ['kalibrasyon', 'calibration', 'المعايرة'], ['iç denetim', 'internal audit', 'التدقيق الداخلي'],
    ['kabul testi', 'acceptance test', 'اختبار القبول'], ['düzeltici faaliyet', 'corrective action', 'الإجراء التصحيحي'],
    ['son kalite kontrolü', 'final quality inspection', 'فحص الجودة الأخير'], ['nihai test', 'final test', 'الاختبار النهائي'],
    ['kabul ölçütü', 'acceptance criteria', 'معايير القبول'], ['onaylayıcı personel', 'certifying staff', 'موظفو التصديق'],
    ['sorumlu müdür', 'accountable manager', 'المدير المسؤول'], ['ağırlık merkezi', 'centre of gravity', 'مركز الثقل'],
    ['gövde', 'airframe', 'الهيكل'], ['kontrol noktası', 'inspection point', 'نقطة الفحص']
  ];

  function aiCfg() { var a = FC.storage.get('ai', null); return a && a.key && a.provider && PROV[a.provider] ? a : null; }
  function onlineOk() { return !!aiCfg() && K.ayar().aiOnline !== false && navigator.onLine !== false; }
  function X(x, l) { return (x && (x[l] || x.tr)) || ''; }

  /* ---------------- çevrim içi ---------------- */
  function baglam(l) {
    var E = ETIKET[l] || ETIKET.tr;
    var out = V.MAKAMLAR.map(function (m) {
      var alt = K.kids(m.id).map(function (x) { return X(x.ad, l); });
      var s = '## ' + X(m.ad, l) + (m.diger ? ' (' + X(m.diger, l) + ')' : '') + '\n' + E.ust + ': ' + (m.ust ? X(K.byId[m.ust].ad, l) : E.yok);
      if (alt.length) s += '\n' + E.alt + ': ' + alt.join(', ');
      if (m.uyeler) s += '\n' + E.uye + ': ' + m.uyeler.map(function (u) { return X(K.byId[u].ad, l); }).join(', ');
      if (m.ozet) s += '\n' + X(m.ozet, l);
      s += '\n' + E.gorev + ':\n' + m.gorev.map(function (x) { return '- ' + X(x, l); }).join('\n');
      s += '\n' + E.yetki + ':\n' + m.yetki.map(function (x) { return '- ' + X(x, l); }).join('\n');
      s += '\n' + E.sinir + ':\n' + m.sinir.concat(m.yapmaz || []).map(function (x) { return '- ' + X(x, l); }).join('\n');
      s += '\n' + E.iliski + ':\n' + m.iliski.map(function (x) { return '- ' + X(K.byId[x.kim].ad, l) + ': ' + X(x.m, l); }).join('\n');
      return s;
    });
    out.push('## ' + E.akis + '\n' + V.AKIS.map(function (a, i) { return (i + 1) + '. ' + X(a.ad, l) + ': ' + X(a.m, l); }).join('\n') + '\n' + X(V.AKIS_RET, l));
    out.push('## ' + E.ilke + '\n' + V.ILKELER.map(function (x) { return '- ' + X(x.ad, l) + ': ' + X(x.m, l); }).join('\n'));
    return out.join('\n\n');
  }
  function sistem(l) {
    return 'You are the advisor inside the "Kalite Teşkilatı" desktop program, which describes the quality organisation of a small hobby unmanned-aircraft manufacturer: positions, duties, authority, limits of authority and relations. ' +
      'Answer ONLY from the organisation definitions below. Use a formal register and the aviation and quality-management terms exactly as they are written in the definitions. ' +
      'Reply in ' + (DIL[l] || 'Turkish') + '. Be concise: first name the position that decides, then cite the relevant duty, authority or limit. ' +
      'If the definitions do not cover the question, say so plainly and do not guess.\n\n# Organisation definitions\n\n' + baglam(l);
  }
  /* msgs: [{role:'user'|'assistant', text}] → yanıt metni */
  async function iste(msgs, system) {
    var a = aiCfg(); if (!a) throw new Error('ANAHTAR_YOK');
    var prov = a.provider, hd = { 'Content-Type': 'application/json' }, u, body, r, j;
    if (FC.usage) FC.usage.count('ai.' + prov);
    var oa = msgs.map(function (m) { return { role: m.role === 'user' ? 'user' : 'assistant', content: m.text }; });
    if (prov === 'gemini') {
      hd['x-goog-api-key'] = a.key;
      body = { systemInstruction: { parts: [{ text: system }] }, contents: msgs.map(function (m) { return { role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] }; }), generationConfig: { temperature: 0.2 } };
      var models = a.model ? [a.model] : GEMINI_MODELS, last = null;
      for (var i = 0; i < models.length; i++) {
        r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(models[i]) + ':generateContent', { method: 'POST', headers: hd, body: JSON.stringify(body) });
        if (r.ok) { j = await r.json(); return ((((j.candidates || [])[0] || {}).content || {}).parts || []).map(function (p) { return p.text || ''; }).join('').trim(); }
        if (r.status === 429 && FC.usage) FC.usage.count('ai.gemini.full');
        last = r.status;
        if (r.status === 400 || r.status === 401 || r.status === 403) break;
      }
      throw new Error('HTTP_' + last);
    }
    if (prov === 'anthropic') {
      u = 'https://api.anthropic.com/v1/messages'; hd['x-api-key'] = a.key; hd['anthropic-version'] = '2023-06-01'; hd['anthropic-dangerous-direct-browser-access'] = 'true';
      body = { model: a.model || 'claude-haiku-5-5', max_tokens: 1200, system: system, messages: oa };
    } else {
      u = prov === 'groq' ? 'https://api.groq.com/openai/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions';
      hd.Authorization = 'Bearer ' + a.key;
      body = { model: a.model || (prov === 'groq' ? 'llama-3.3-70b-versatile' : 'gpt-4o-mini'), temperature: 0.2, messages: [{ role: 'system', content: system }].concat(oa) };
    }
    r = await fetch(u, { method: 'POST', headers: hd, body: JSON.stringify(body) });
    if (!r.ok) { if (r.status === 429 && FC.usage) FC.usage.count('ai.' + prov + '.full'); throw new Error('HTTP_' + r.status); }
    j = await r.json();
    if (prov === 'anthropic') return (j.content || []).map(function (p) { return p.text || ''; }).join('').trim();
    return String((((j.choices || [])[0] || {}).message || {}).content || '').trim();
  }

  /* ---------------- çevrim dışı (yerleşik danışman) ---------------- */
  var DUR = { tr: 'bir ve ile için ama ya da veya bu şu olan olarak gibi mi mı mu mü ne nasıl hangi kim kime kimi neyi nedir', en: 'the and for with that this what which who whom does can not are from into have has how', ar: 'من في على إلى عن أن هل ما هو هي التي الذي مع أو ثم لا' };
  function kok(w, l) {
    if (l === 'ar') { w = w.replace(/^(وال|بال|لل|ال|و|ب|ل)(?=.{3,})/, ''); return w.slice(0, 4); }
    return w.slice(0, 4);
  }
  function kokler(s, l) {
    var dur = {}; (DUR[l] || '').split(' ').forEach(function (w) { dur[w] = 1; });
    var out = [];
    String(s).toLocaleLowerCase(l === 'tr' ? 'tr' : undefined).replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).forEach(function (w) {
      var sayi = /^\d+$/.test(w);
      if ((w.length < 3 && !sayi) || dur[w]) return;
      var k = sayi ? w : kok(w, l); if ((sayi || k.length >= 2) && out.indexOf(k) < 0) out.push(k);
    });
    return out;
  }
  var NIYET = {
    sinir: { tr: ['yapam', 'veremez', 'edemez', 'sınır', 'yasak', 'olmaz', 'yapma', 'değiş'], en: ['cannot', 'limit', 'forbid', 'allowed', 'must not'], ar: ['يجوز', 'حدود', 'يحق', 'ممنوع'] },
    bagli: { tr: ['bağlı', 'amir', 'kime'], en: ['report', 'superior'], ar: ['يتبع', 'رئيس'] },
    yetki: { tr: ['yetki', 'karar', 'yapabil', 'edebil'], en: ['authority', 'decide', 'may '], ar: ['صلاح', 'يقرر'] }
  };
  function niyet(q, l) {
    var s = q.toLocaleLowerCase(l === 'tr' ? 'tr' : undefined), out = null;
    ['sinir', 'bagli', 'yetki'].some(function (n) { return (NIYET[n][l] || []).some(function (w) { if (s.indexOf(w) >= 0) { out = n; return true; } return false; }); });
    return out;
  }
  var dizin = {};
  function ifadeler(l) {
    if (dizin[l]) return dizin[l];
    var list = [];
    V.MAKAMLAR.forEach(function (m) {
      var ek = kokler(X(m.ad, l), l);
      [['gorev', m.gorev], ['yetki', m.yetki], ['sinir', m.sinir.concat(m.yapmaz || [])], ['iliski', m.iliski.map(function (x) { return x.m; })]].forEach(function (g) {
        g[1].forEach(function (x) { list.push({ id: m.id, tip: g[0], metin: X(x, l), k: kokler(X(x, l), l), ek: ek }); });
      });
    });
    V.AKIS.forEach(function (a) { list.push({ id: a.kim[0], tip: 'akis', metin: X(a.ad, l) + ': ' + X(a.m, l), k: kokler(X(a.ad, l) + ' ' + X(a.m, l), l), ek: [] }); });
    V.ILKELER.forEach(function (x) { list.push({ id: null, tip: 'ilke', metin: X(x.ad, l) + '. ' + X(x.m, l), k: kokler(X(x.ad, l) + ' ' + X(x.m, l), l), ek: [] }); });
    dizin[l] = list; return list;
  }
  /* döner: {giris, oge:[{id, tip, metin}]} ya da null */
  function yerel(q, l) {
    var qk = kokler(q, l); if (!qk.length) return null;
    var ny = niyet(q, l);
    /* soruda adı geçen makam(lar): adının köklerinin tamamı soruda varsa */
    var adli = V.MAKAMLAR.filter(function (m) { var ak = kokler(X(m.ad, l), l); return ak.length && ak.every(function (k) { return qk.indexOf(k) >= 0; }); });
    if (!adli.length) adli = V.MAKAMLAR.filter(function (m) { var ak = kokler(X(m.ad, l), l).filter(function (k) { return !/^\d+$/.test(k); }); var n = ak.filter(function (k) { return qk.indexOf(k) >= 0; }).length; return ak.length >= 2 && n >= 2; });
    var E = ETIKET[l] || ETIKET.tr, oge = [];
    if (adli.length && adli.length <= 3 && ny) {
      adli.forEach(function (m) {
        if (ny === 'bagli') {
          oge.push({ id: m.id, tip: 'bagli', metin: E.ust + ': ' + (m.ust ? X(K.byId[m.ust].ad, l) : E.yok) });
          var alt = K.kids(m.id); if (alt.length) oge.push({ id: m.id, tip: 'bagli', metin: E.alt + ': ' + alt.map(function (x) { return X(x.ad, l); }).join(', ') });
        } else (ny === 'sinir' ? m.sinir.concat(m.yapmaz || []) : m.yetki).forEach(function (x) { oge.push({ id: m.id, tip: ny, metin: X(x, l) }); });
      });
      return { oge: oge };
    }
    var adIds = adli.map(function (m) { return m.id; });
    var puanli = ifadeler(l).map(function (s) {
      var p = 0; s.k.forEach(function (k) { if (qk.indexOf(k) >= 0) p += 1; });
      if (!p) return null;
      if (adIds.indexOf(s.id) >= 0) p += 2;
      if (ny && s.tip === ny) p += 1;
      return { s: s, p: p };
    }).filter(Boolean).sort(function (a, b) { return b.p - a.p; });
    if (!puanli.length || puanli[0].p < 2) {
      if (adli.length === 1) { var m = adli[0]; return { oge: m.gorev.slice(0, 3).map(function (x) { return { id: m.id, tip: 'gorev', metin: X(x, l) }; }).concat(m.sinir.slice(0, 2).map(function (x) { return { id: m.id, tip: 'sinir', metin: X(x, l) }; })) }; }
      return null;
    }
    var esik = Math.max(2, puanli[0].p - 1);
    puanli.filter(function (x) { return x.p >= esik; }).slice(0, 6).forEach(function (x) { oge.push({ id: x.s.id, tip: x.s.tip, metin: x.s.metin }); });
    return { oge: oge };
  }

  /* ---------------- sohbet ---------------- */
  function gecmis() { var a = FC.storage.get(CHAT, []); return Array.isArray(a) ? a : []; }
  function kaydet(a) { FC.storage.set(CHAT, a.slice(-MAX_KEEP)); }
  function zengin(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }
  function yanitEl(m) {
    var b = el('div.kt-msg.a');
    if (m.a && m.a.oge) {
      b.appendChild(el('div.kt-msg-h', { text: t('kt.dn.ilgili') }));
      b.appendChild(el('ul.kt-ans', null, m.a.oge.map(function (o) {
        return el('li.tip-' + o.tip, null, [o.id ? K.cip(o.id) : null, el('span', { text: o.metin })]);
      })));
    } else b.appendChild(el('div', { html: zengin(m.a && m.a.metin || '') }));
    b.appendChild(el('div.kt-msg-f', null, [el('span.badge', { text: m.mod === 'on' ? t('kt.dn.cevrimici') + (m.kim ? ' · ' + m.kim : '') : t('kt.dn.cevrimdisi') }), m.uyari ? el('span.muted', { text: m.uyari }) : null]));
    return b;
  }
  async function sor(q, onDraw) {
    q = String(q || '').trim(); if (!q) return;
    var l = K.lang(), hist = gecmis(), m = { q: q, a: null, mod: 'off', l: l };
    hist.push(m); kaydet(hist); onDraw(true);
    if (onlineOk()) {
      try {
        var onceki = hist.slice(-MAX_TURNS - 1, -1).filter(function (x) { return x.mod === 'on' && x.a && x.a.metin; });
        var msgs = []; onceki.forEach(function (x) { msgs.push({ role: 'user', text: x.q }); msgs.push({ role: 'assistant', text: x.a.metin }); });
        msgs.push({ role: 'user', text: q });
        var out = await iste(msgs, sistem(l));
        if (out) { m.a = { metin: out }; m.mod = 'on'; m.kim = PROV[aiCfg().provider].ad; }
      } catch (e) { m.uyari = t('kt.dn.yedek'); }
    } else if (!aiCfg()) m.uyari = t('kt.dn.anahtarYok');
    if (!m.a) { var y = yerel(q, l); m.a = y || { metin: t('kt.dn.bulunamadi') }; m.mod = 'off'; }
    kaydet(hist); onDraw(false);
  }
  function page(c) {
    var msgs = el('div.kt-msgs'), ta = el('textarea', { rows: '2', placeholder: t('kt.dn.ph'), dir: 'auto' });
    var gonder = el('button.btn.primary', { type: 'button', 'data-fc-track': 'kt.dn.sor', html: icon('send') + esc(t('kt.dn.sor')) });
    function ciz(bekle) {
      var h = gecmis(); msgs.innerHTML = '';
      if (!h.length) {
        msgs.appendChild(el('div.kt-empty', null, [el('div.kt-empty-ic', { html: icon('sparkles') }), el('p.muted', { text: t('kt.dn.sub') }),
          el('div.kt-chips', null, ['q1', 'q2', 'q3', 'q4'].map(function (k) { return el('button.kt-chip', { type: 'button', text: t('kt.dn.' + k), onclick: function () { gitsin(t('kt.dn.' + k)); } }); }))]));
      }
      h.forEach(function (m, i) {
        msgs.appendChild(el('div.kt-msg.q', { text: m.q, dir: 'auto' }));
        if (m.a) msgs.appendChild(yanitEl(m));
        else if (bekle && i === h.length - 1) msgs.appendChild(el('div.kt-msg.a.bekle', { text: t('kt.dn.hazir') }));
      });
      msgs.scrollTop = msgs.scrollHeight;
      gonder.disabled = !!bekle;
    }
    function gitsin(q) { ta.value = ''; sor(q, ciz); }
    gonder.addEventListener('click', function () { gitsin(ta.value); });
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); gitsin(ta.value); } });
    var durum = el('span.badge', { text: onlineOk() ? t('kt.dn.cevrimici') + ' · ' + PROV[aiCfg().provider].ad : t('kt.dn.cevrimdisi') });
    var temizle = el('button.btn.small.ghost', { type: 'button', html: icon('trash') + esc(t('kt.dn.temizle')), onclick: function () { kaydet([]); ciz(false); } });
    c.appendChild(el('div.card.kt-chat', null, [el('div.kt-chat-head', null, [durum, temizle]), msgs, el('div.kt-chat-form', null, [ta, gonder])]));
    ciz(false);
  }

  /* ---------------- çeviri (not alanı) ---------------- */
  function sozluk(metin, from) {
    var idx = { tr: 0, en: 1, ar: 2 }[from] || 0, s = String(metin).toLocaleLowerCase(from === 'tr' ? 'tr' : undefined);
    var rows = TERIM.concat(V.MAKAMLAR.map(function (m) { return [m.ad.tr, m.ad.en, m.ad.ar]; }));
    return rows.filter(function (r) { return s.indexOf(String(r[idx]).toLocaleLowerCase(from === 'tr' ? 'tr' : undefined)) >= 0; });
  }
  async function cevir(metin, from, to) {
    var mem = sozluk(metin, from), fi = { tr: 0, en: 1, ar: 2 }[from], ti = { tr: 0, en: 1, ar: 2 }[to];
    if (onlineOk()) {
      try {
        var sys = 'You are a professional translator for aviation manufacturing and quality management. Translate the user\'s text from ' + DIL[from] + ' into ' + DIL[to] + '. ' +
          'Use a formal register and standard aviation / quality-management terminology (ICAO and EASA usage); never colloquial wording. Keep line breaks. Return ONLY the translation, no notes.' +
          (mem.length ? '\nMandatory glossary (source = target):\n' + mem.map(function (r) { return r[fi] + ' = ' + r[ti]; }).join('\n') : '');
        var out = await iste([{ role: 'user', text: metin }], sys);
        if (out) return { text: out, engine: PROV[aiCfg().provider].ad };
      } catch (e) { /* çevrimdışına düş */ }
    }
    if (window.FCYZ && FCYZ.available()) {
      var r = await FCYZ.translate(metin, from, to, { memory: mem });
      if (r && r.text) return { text: r.text, engine: r.engine || t('kt.dn.cevrimdisi') };
    }
    throw new Error('CEVIRI_YOK');
  }

  /* ---------------- Ayarlar kartı ---------------- */
  function card() {
    var c = ui.card({ key: 'kt-ai', title: t('kt.dn.kart'), icon: 'sparkles', desc: t('kt.dn.kartM') });
    var body = el('div'); c.appendChild(body);
    function draw() {
      var a = FC.storage.get('ai', null) || { provider: 'gemini', key: '' };
      body.innerHTML = '';
      var sProv = el('select', null, Object.keys(PROV).map(function (p) { var o = el('option', { value: p, text: PROV[p].ad }); if (p === a.provider) o.selected = true; return o; }));
      var iKey = el('input', { type: 'password', value: a.key || '', autocomplete: 'off', dir: 'ltr' });
      var iModel = el('input', { type: 'text', value: a.model || '', autocomplete: 'off', dir: 'ltr', placeholder: (a.provider || 'gemini') === 'gemini' ? GEMINI_MODELS[0] : '' });
      var cOn = el('input', { type: 'checkbox' }); cOn.checked = K.ayar().aiOnline !== false;
      var st = el('span.kt-status.muted');
      var link = el('a', { href: '#', text: t('kt.ai.al'), onclick: function (e) { e.preventDefault(); ui.openUrl(PROV[sProv.value].url); } });
      body.appendChild(el('div.kt-form', null, [
        el('label.field', null, [el('span.field-label', { text: t('kt.ai.saglayici') }), sProv]),
        el('label.field', null, [el('span.field-label', { text: t('kt.ai.model') }), iModel]),
        el('label.field.wide', null, [el('span.field-label', { text: t('kt.ai.anahtar') }), iKey, el('span.field-hint', null, [link])]),
        el('label.check.wide', null, [cOn, el('span', { text: t('kt.ai.acik') })])
      ]));
      var bSave = el('button.btn.small.primary', { type: 'button', 'data-fc-track': 'kt.ai.kaydet', html: icon('check') + esc(t('kt.ai.dene')) });
      bSave.addEventListener('click', async function () {
        var v = { provider: sProv.value, key: iKey.value.trim() }; if (iModel.value.trim()) v.model = iModel.value.trim();
        K.ayarYaz({ aiOnline: cOn.checked ? null : false });
        if (!v.key) { FC.storage.remove('ai'); ui.toast(t('kt.ai.silindi')); draw(); return; }
        FC.storage.set('ai', v);
        bSave.disabled = true; st.textContent = '…';
        try { await iste([{ role: 'user', text: 'ping' }], 'Reply with the single word OK.'); st.textContent = t('kt.ai.gecerli'); }
        catch (e) { st.textContent = /HTTP_(400|401|403)/.test(String(e.message)) ? t('kt.ai.gecersiz') : t('kt.ai.denenemedi'); }
        bSave.disabled = false;
      });
      var row = el('div.kt-row', null, [bSave]);
      if (a.key) row.appendChild(el('button.btn.small.ghost', { type: 'button', text: t('kt.ai.sil'), onclick: function () { FC.storage.remove('ai'); ui.toast(t('kt.ai.silindi')); draw(); } }));
      row.appendChild(st);
      body.appendChild(row);
    }
    draw();
    return c;
  }

  K.cevir = cevir;
  K.danisman = { page: page, card: card, yerel: yerel, kokler: kokler, baglam: baglam, sozluk: sozluk, onlineOk: onlineOk };
})();
