// Electron açılış testi: gerçek ana süreç + preload + arayüz. Pencere açılır, ortak çekirdek başlar, tam ekran, menü, üst çubuk,
// şema (17 kutu) ve odak makamın ayrıntısı çizilir; yerleşik danışman üç dilde doğru makamı bulur.
// Linux'ta ekran yoksa xvfb-run ile çalışır (CI: ubuntu-latest). Electron ikilisi yoksa (npm ci yapılmadıysa) atlanır.
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const ROOT = path.join(__dirname, '..');

let electron = null;
try { electron = require('electron'); } catch (e) { }
const needX = process.platform === 'linux' && !process.env.DISPLAY;
const hasXvfb = !needX || spawnSync('sh', ['-c', 'command -v xvfb-run'], { encoding: 'utf8' }).status === 0;
const skip = !electron || typeof electron !== 'string' ? 'electron yok' : !hasXvfb ? 'xvfb-run yok' : false;

function calistir(env) {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'kt-smoke-'));
  const args = [ROOT, '--no-sandbox', '--disable-gpu', '--user-data-dir=' + userData];
  const cmd = needX ? 'xvfb-run' : electron;
  const full = needX ? ['-a', '-s', '-screen 0 1600x1000x24', electron].concat(args) : args;
  const r = spawnSync(cmd, full, { encoding: 'utf8', timeout: 100000, env: Object.assign({}, process.env, { KT_SMOKE: '1', ELECTRON_DISABLE_SECURITY_WARNINGS: '1' }, env || {}) });
  const line = String(r.stdout || '').split('\n').find((l) => l.startsWith('KT_SMOKE '));
  assert.ok(line, 'çıktı yok: ' + (r.stdout || '') + (r.stderr || '').slice(-2000));
  return JSON.parse(line.slice(9));
}

test('Electron: pencere yüklenir, çekirdek başlar, tam ekran, şema çizilir', { skip, timeout: 120000 }, () => {
  const o = calistir();
  console.log(o);
  assert.deepStrictEqual(o.errors, []);
  assert.strictEqual(o.fc, true, 'FC çekirdeği yüklü');
  assert.strictEqual(o.host, 'electron', 'fcHost tanındı');
  assert.strictEqual(o.api, true, 'electronAPI + lan');
  assert.strictEqual(o.yz, true, 'yerel zekâ köprüsü');
  assert.strictEqual(o.hazir, true);
  assert.strictEqual(o.version, require('../package.json').version);
  assert.strictEqual(o.appVersion, require('../package.json').version);
  assert.strictEqual(o.topbar, true);
  assert.strictEqual(o.winBtns, 4, 'Küçült · Orta · Tam ekran · Kapat');
  assert.strictEqual(o.nav, 5, 'menü öğeleri');
  assert.strictEqual(o.kutu, 17, '16 makam + 1 kurul');
  assert.strictEqual(o.detay, true, 'odak makamın ayrıntısı açık');
  assert.strictEqual(o.scheme, 'falcon');
  assert.strictEqual(o.fullscreen, true, 'her açılışta tam ekran');
  assert.strictEqual(o.ok, true);
});

test('Electron: üç dil, sayfalar ve yerleşik danışman', { skip, timeout: 120000 }, () => {
  // Arapçaya geç, bütün sayfaları dolaş, ad yaz, danışmana üç dilde sor; sonucu başlığa yaz (duman çıktısındaki "title")
  const js = `(async () => {
    const out = {};
    const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.remove());
    for (const l of ['en', 'ar', 'tr']) {
      FC.i18n.set(l); await bekle(60);
      out[l] = { dir: document.documentElement.dir, baslik: document.getElementById('pageTitle').textContent, kutu: document.querySelector('.kt-box.ana .kt-b-ad').textContent };
      for (const p of ['makamlar', 'akis', 'danisman', 'ayarlar', 'sema']) { KT.go(p); await bekle(40); out[l][p] = document.getElementById('content').children.length; }
    }
    KT.yaz('uoy', { ad: 'Deneme Kişi', vekil: 'Vekil Kişi' }); KT.go('sema');
    out.ad = document.querySelector('.kt-box.ana .kt-b-kisi').textContent;
    out.ornekKalkti = !document.querySelector('.kt-box.ana .kt-b-kisi em');
    const r1 = KT.birlestir([{ id: 'km', ad: 'Uzak Kişi', updatedAt: '2030-01-01T00:00:00.000Z' }, { id: 'uoy', ad: 'Eski Kişi', updatedAt: '2000-01-01T00:00:00.000Z' }], 'test');
    out.birlesim = r1; out.uoy = KT.kisi('uoy').ad; out.km = KT.kisi('km').ad;
    const ids = (q, l) => ((KT.danisman.yerel(q, l) || { oge: [] }).oge.map((o) => o.id));
    out.dn = { tr1: ids('Reddedilen ürünü kim serbest bırakabilir?', 'tr'), tr2: ids('Ürün Onay Yetkilisi neyi yapamaz?', 'tr'), tr3: ids('Hat 1 Kontrolcüsü kime bağlı?', 'tr'),
      en: ids('With which documents does a product leave the store?', 'en'), ar: ids('من يملك الإفراج عن منتج مرفوض؟', 'ar') };
    out.sozluk = KT.danisman.sozluk('Uygunluk Belgesi imzalanmadan sevk emri uygulanmaz.', 'tr').length;
    document.title = JSON.stringify(out);
  })()`;
  const o = calistir({ KT_SHOT_JS: js });
  assert.deepStrictEqual(o.errors, []);
  const t = JSON.parse(o.title);
  console.log(JSON.stringify(t));
  assert.strictEqual(t.en.dir, 'ltr'); assert.strictEqual(t.ar.dir, 'rtl'); assert.strictEqual(t.tr.dir, 'ltr');
  assert.strictEqual(t.en.kutu, 'Product Release Authority'); assert.strictEqual(t.ar.kutu, 'مسؤول اعتماد المنتج'); assert.strictEqual(t.tr.kutu, 'Ürün Onay Yetkilisi');
  ['en', 'ar', 'tr'].forEach((l) => ['makamlar', 'akis', 'danisman', 'ayarlar', 'sema'].forEach((p) => assert.ok(t[l][p] >= 1, l + ' / ' + p + ' boş')));
  assert.ok(t.ad.includes('Deneme Kişi')); assert.strictEqual(t.ornekKalkti, true);
  assert.strictEqual(t.birlesim.added, 1, 'uzaktaki yeni kayıt eklenir');
  assert.strictEqual(t.birlesim.conflicts, 1, 'farklı düzenlenen kayıt çakışma yedeğine düşer');
  assert.strictEqual(t.uoy, 'Deneme Kişi', 'yeni olan kalır, üstüne yazılmaz'); assert.strictEqual(t.km, 'Uzak Kişi');
  assert.ok(t.dn.tr1.some((id) => ['gm', 'udk', 'uoy'].includes(id)), 'ret → kurul / genel müdür / onay yetkilisi');
  assert.ok(t.dn.tr2.length >= 5 && t.dn.tr2.every((id) => id === 'uoy'), 'odak makamın sınırları');
  assert.ok(t.dn.tr3.length && t.dn.tr3.every((id) => id === 'h1k'), 'bağlılık');
  assert.ok(t.dn.en.some((id) => ['dd', 'td', 'uoy'].includes(id)), 'iki belge → depo');
  assert.ok(t.dn.ar.length > 0, 'Arapça soru yanıtlanır');
  assert.strictEqual(t.sozluk, 2, 'terim sözlüğü metindeki terimleri bulur');
});
