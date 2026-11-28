// Kalite Teşkilatı — düğümsüz (Node) testler: veri bütünlüğü, üç dilin eşliği, sürüm dosyası, Wi-Fi taşıyıcısı.
// Arayüzün kendisi (şema, ayrıntı, çekirdek) test/electron-smoke.test.js'te gerçek Electron ile denenir.
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const V = require('../www/veri.js');
const M = require('../www/metin.js');
const DILLER = ['tr', 'en', 'ar'];
const AR = /[؀-ۿ]/;

function ucDil(x, yer) {
  assert.ok(x && typeof x === 'object', yer + ': metin nesnesi');
  DILLER.forEach((l) => assert.ok(typeof x[l] === 'string' && x[l].trim().length > 1, yer + ': ' + l + ' eksik'));
  assert.ok(AR.test(x.ar), yer + ': Arapça metin Arap harfi içermiyor');
  assert.ok(!AR.test(x.tr) && !AR.test(x.en), yer + ': tr/en içinde Arap harfi');
}

test('sürüm dosyası güncel (www/surum.js = package.json + release-notes.json)', () => {
  execFileSync(process.execPath, [path.join(ROOT, 'tools', 'surum.js'), '--check'], { stdio: 'pipe' });
  const pkg = require('../package.json');
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
  const notes = require('../release-notes.json');
  assert.ok(notes[pkg.version], 'release-notes.json: bu sürümün notu yok');
  DILLER.forEach((l) => assert.strictEqual(notes[l], notes[pkg.version][l], 'üst düzey not = sürüm notu (' + l + ')'));
});

test('makamlar: 16 makam + 1 kurul, tek kök, bağlılıklar geçerli', () => {
  const ids = V.MAKAMLAR.map((m) => m.id);
  assert.strictEqual(new Set(ids).size, ids.length, 'kimlikler benzersiz');
  assert.strictEqual(V.MAKAMLAR.filter((m) => m.tur === 'makam').length, 16);
  assert.strictEqual(V.MAKAMLAR.filter((m) => m.tur === 'kurul').length, 1);
  assert.deepStrictEqual(V.MAKAMLAR.filter((m) => !m.ust).map((m) => m.id), ['gm']);
  assert.strictEqual(V.MAKAMLAR.filter((m) => m.ana).length, 1, 'tek odak makam');
  V.MAKAMLAR.forEach((m) => {
    if (m.ust) assert.ok(ids.includes(m.ust), m.id + ': üst makam yok');
    assert.ok(V.KOLLAR[m.kol], m.id + ': kol tanımsız');
    let p = m, n = 0; while (p.ust) { p = V.MAKAMLAR.find((x) => x.id === p.ust); assert.ok(++n < 6, m.id + ': döngü'); }
    assert.strictEqual(p.id, 'gm');
    assert.ok(n <= 3, m.id + ': en fazla üç basamak');
  });
  // kalite kolu üretimden ayrı: hat kontrolcüleri Ürün Onay Yetkilisine, o da Kalite Müdürüne bağlı
  const by = Object.fromEntries(V.MAKAMLAR.map((m) => [m.id, m]));
  assert.strictEqual(by.h1k.ust, 'uoy'); assert.strictEqual(by.h2k.ust, 'uoy'); assert.strictEqual(by.uoy.ust, 'km'); assert.strictEqual(by.km.ust, 'gm');
  assert.strictEqual(by.h1s.ust, 'um'); assert.strictEqual(by.ntb.ust, 'mt');
});

test('makam içerikleri üç dilde eksiksiz', () => {
  const ids = V.MAKAMLAR.map((m) => m.id);
  V.MAKAMLAR.forEach((m) => {
    ucDil(m.ad, m.id + '.ad'); ucDil(m.alt, m.id + '.alt');
    if (m.diger) ucDil(m.diger, m.id + '.diger');
    if (m.ozet) ucDil(m.ozet, m.id + '.ozet');
    ['gorev', 'yetki', 'sinir'].forEach((k) => { assert.ok(Array.isArray(m[k]) && m[k].length >= 3, m.id + '.' + k + ': en az 3 madde'); m[k].forEach((x, i) => ucDil(x, m.id + '.' + k + '[' + i + ']')); });
    assert.ok(Array.isArray(m.iliski) && m.iliski.length >= 3, m.id + '.iliski');
    m.iliski.forEach((x, i) => { assert.ok(ids.includes(x.kim) && x.kim !== m.id, m.id + '.iliski[' + i + ']: makam yok'); ucDil(x.m, m.id + '.iliski[' + i + ']'); });
    if (m.tur === 'makam') assert.ok(typeof m.ornek === 'string' && m.ornek.trim(), m.id + ': örnek ad');
    if (m.tur === 'kurul') { assert.ok(m.uyeler.length >= 3); m.uyeler.concat([m.sekreter]).forEach((u) => assert.ok(ids.includes(u), m.id + ': üye yok ' + u)); }
    if (m.ana) { assert.strictEqual(m.yapar.length, m.yapmaz.length); m.yapar.concat(m.yapmaz).forEach((x, i) => ucDil(x, m.id + '.yapar/yapmaz[' + i + ']')); }
  });
});

test('akış ve ilkeler: 8 adım, iki anahtar, 8 ilke', () => {
  const ids = V.MAKAMLAR.map((m) => m.id);
  assert.strictEqual(V.AKIS.length, 8);
  V.AKIS.forEach((a) => { ucDil(a.ad, a.id + '.ad'); ucDil(a.m, a.id + '.m'); a.kim.forEach((k) => assert.ok(ids.includes(k), a.id + ': makam yok ' + k)); });
  assert.deepStrictEqual(V.AKIS.filter((a) => a.anahtar).map((a) => [a.anahtar, a.kim[0]]), [[1, 'uoy'], [2, 'td']]);
  ucDil(V.AKIS_RET, 'AKIS_RET');
  assert.strictEqual(V.ILKELER.length, 8);
  V.ILKELER.forEach((x, i) => { ucDil(x.ad, 'ilke' + i + '.ad'); ucDil(x.m, 'ilke' + i + '.m'); });
  Object.keys(V.KOLLAR).forEach((k) => ucDil(V.KOLLAR[k], 'kol.' + k));
});

test('arayüz metinleri: tr / en / ar aynı anahtarlar ve aynı yer tutucular', () => {
  const k = Object.keys(M.tr).sort();
  assert.ok(k.length > 100);
  DILLER.forEach((l) => assert.deepStrictEqual(Object.keys(M[l]).sort(), k, l + ': anahtarlar farklı'));
  k.forEach((key) => {
    DILLER.forEach((l) => assert.ok(typeof M[l][key] === 'string' && M[l][key].length, key + ' (' + l + ') boş'));
    const ph = (s) => (s.match(/\{[a-z]+\}/g) || []).sort().join();
    assert.strictEqual(ph(M.en[key]), ph(M.tr[key]), key + ': en yer tutucuları');
    assert.strictEqual(ph(M.ar[key]), ph(M.tr[key]), key + ': ar yer tutucuları');
    assert.ok(AR.test(M.ar[key]), key + ': Arapça metin Arap harfi içermiyor');
  });
});

test('arayüz dosyaları: kullanılan metin anahtarları tanımlı', () => {
  const src = ['app.js', 'esitle.js', 'wifi.js', 'danisman.js', 'kabuk.js'].map((f) => fs.readFileSync(path.join(ROOT, 'www', f), 'utf8')).join('\n');
  const used = new Set((src.match(/'kt\.[a-zA-Z0-9.]+'/g) || []).map((s) => s.slice(1, -1)).filter((s) => !/\.$/.test(s)));
  const eksik = Array.from(used).filter((key) => !M.tr[key] && !/^kt\.(nav|kutu|cip|cevir|yazdir|a\.anahtar|sy\.kaydet|wf\.kaydet|ai\.kaydet|dn\.sor|durum|sohbet)$/.test(key));
  assert.deepStrictEqual(eksik, [], 'tanımsız metin anahtarı');
  ['sema', 'makamlar', 'akis', 'danisman', 'ayarlar'].forEach((p) => assert.ok(M.tr['kt.nav.' + p], 'menü: ' + p));
});

test('Wi-Fi taşıyıcısı: özel adres süzgeci', () => {
  const lan = require('../lan.js');
  ['10.0.0.5', '172.16.4.1', '172.31.255.254', '192.168.1.20', '169.254.10.1', '::ffff:192.168.1.7'].forEach((ip) => assert.ok(lan.ozelAdres(ip), ip));
  ['8.8.8.8', '172.32.0.1', '127.0.0.1', '192.169.1.1', '1.2.3', 'abc', '', '999.1.1.1'].forEach((ip) => assert.ok(!lan.ozelAdres(ip), ip));
  assert.ok(lan.ozelAdres('127.0.0.1', true));
  assert.ok(lan.yayinAdresleri().includes('255.255.255.255'));
});

test('Wi-Fi taşıyıcısı: iki bilgisayar aynı kodla veri alışverişi yapar, yanlış kod reddedilir', async () => {
  const lan = require('../lan.js');
  const sahte = () => ({ app: { on() {}, getPath: () => os.tmpdir() }, ipcMain: null });
  const dir = (n) => fs.mkdtempSync(path.join(os.tmpdir(), 'kt-lan-' + n + '-'));
  const A = lan.install(Object.assign(sahte(), { dir: dir('a'), httpPort: 41862, udp: false, yerelAdres: true }));
  const B = lan.install(Object.assign(sahte(), { dir: dir('b'), httpPort: 41863, udp: false, yerelAdres: true }));
  const C = lan.install(Object.assign(sahte(), { dir: dir('c'), httpPort: 41864, udp: false, yerelAdres: true }));
  try {
    assert.throws(() => A.ayar({ acik: true, kod: '123' }), /KOD/, 'kısa kod reddedilir');
    assert.strictEqual(A.ayar({ acik: true, kod: 'ortak-kod-1', ad: 'A' }).acik, true);
    B.ayar({ acik: true, kod: 'ortak-kod-1', ad: 'B' });
    C.ayar({ acik: true, kod: 'baska-kod-9', ad: 'C' });
    await new Promise((r) => setTimeout(r, 300));
    const snap = { app: 'kalite-teskilati', kimden: A.durum().id, ad: 'A', kadro: [{ id: 'uoy', ad: 'Deneme Kişi', updatedAt: '2026-01-01T00:00:00.000Z' }] };
    A.yayinla(JSON.stringify(snap));
    const st = await B.ekle('127.0.0.1:41862');
    assert.strictEqual(st.esler.length, 1); assert.strictEqual(st.esler[0].ad, 'A');
    const got = await B.cek(st.esler[0].id);
    assert.deepStrictEqual(got, snap, 'eşin anlık görüntüsü aynen gelir');
    await B.gonder(st.esler[0].id, JSON.stringify(Object.assign({}, snap, { kimden: B.durum().id, ad: 'B' })));
    const inbox = A.gelen();
    assert.strictEqual(inbox.length, 1); assert.strictEqual(inbox[0].ad, 'B');
    assert.strictEqual(A.gelen().length, 0, 'gelen kutusu alınınca boşalır');
    await assert.rejects(() => C.ekle('127.0.0.1:41862'), /KOD/, 'farklı kodlu bilgisayar bağlanamaz');
    await assert.rejects(() => B.ekle('8.8.8.8'), /IP/, 'özel ağ dışındaki adres reddedilir');
    await assert.rejects(() => B.gonder(st.esler[0].id, JSON.stringify({ app: 'baska', kadro: [] })), /HTTP_400/, 'başka uygulamanın paketi reddedilir');
    assert.ok(!JSON.stringify(A.durum()).includes('ortak-kod-1'), 'durum eşleşme kodunu açığa çıkarmaz');
  } finally { A.durdur(); B.durdur(); C.durdur(); }
});
