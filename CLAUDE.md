# Kalite Teşkilatı — çalışma notları

- Yapı: Electron (`main.js`, `preload.js`, `lan.js`) + düz JS arayüz (`www/`). `cekirdek/` ve `www/cekirdek/` ortak çekirdeğin kopyasıdır
  (değiştirmeyin; ortak-cekirdek'ten kopyalanır, sürüm `cekirdek/VERSION`).
- Makam içerikleri `www/veri.js` (tr/en/ar aynı sırada), arayüz metinleri `www/metin.js` (aynı anahtarlar; test denetler).
- Veri: yalnız görevli/vekil adları ve notlar kullanıcıya aittir. `%APPDATA%\KaliteTeskilati\kadro.json` (+ `.bak`) ve localStorage `fc.kt.durum`.
  Veri klasörünün adı `main.js` içinde sabittir ve ASLA değişmez. Kişi adı depoya girmez; `veri.js`'teki adlar uydurma örneklerdir.
- Sürüm tek kaynak: `package.json` → `node tools/surum.js X.Y.Z`. Her sürümde `release-notes.json`'a hem `"X.Y.Z"` anahtarı hem üst düzey tr/en/ar yazılır.
- Kurallar: masaüstü yalnız kurulumlu (NSIS), taşınabilir yok; her açılış tam ekran; Ayarlar'ın sonunda "Admin ile iletişim"; yapay zekâ ve
  eşitleme kullanıcının kendi hesabıyla (kendi anahtarı, kendi özel GitHub deposu); Firebase yok; güncelleme GitHub Releases + FCD1 yama.
- Eşitleme kuralı: hiçbir kayıt silinmez / üstüne yazılmaz (`FC.lanMerge`); kaybeden hal çakışma yedeğine düşer.
- Terimler resmî havacılık ve kalite yönetimi dilindedir; Arapça terimler kaynak belgedeki karşılıklarla aynıdır.
- Test: `npm test`. Yayın: `git tag vX.Y.Z && git push --tags` (ya da Actions → release → Run workflow, main).
