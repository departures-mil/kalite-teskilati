# Kalite Teşkilatı

Kalite kontrol teşkilatının tıklanabilir hiyerarşi şeması: 16 makam ve 1 kurul. Kutuya tıklayınca makamın görevleri, yetkileri,
yetki sınırları ve diğer makamlarla ilişkileri açılır; her kutuya görevli ve vekil adı yazılır. Türkçe, İngilizce ve Arapça
(sağdan sola). Windows masaüstü, kurulumlu.

- **Hiyerarşi şeması** — Genel Müdür, dört kol (kalite, üretim, mühendislik ve test, tedarik ve depo) ve bağlı makamlar.
- **Ürün Onay Yetkilisi** — odak makam: görev, yetki, yetki sınırı, ilişkiler, yapar / yapmaz.
- **Sevk onay akışı** — sekiz adım ve iki anahtar kuralı (Uygunluk Belgesi + sevk emri).
- **Danışman** — kendi yapay zekâ anahtarınızla çevrim içi; anahtar ya da internet yokken yerleşik danışmanla çevrim dışı.
- **Çeviri** — notlar üç dile çevrilir: önce çevrim içi yapay zekâ, yoksa çevrimdışı paket (TranslateGemma / NLLB-200).
- **Eşitleme** — kendi özel GitHub deponuz; internet yokken aynı ağdaki bilgisayarlar arasında Wi-Fi. Hiçbir kayıt silinmez ya da
  üstüne yazılmaz; çakışan eski hal yedeklenir.
- **Güncelleme** — uygulama içinden tek tuşla; yalnızca değişen kısımlar iner (yama), olmazsa tam dosyaya geçer.

Görevli adları ve notlar bu depoya girmez: yalnız kullanıcının bilgisayarında (`%APPDATA%\KaliteTeskilati`) durur.

## Kurulum

[Releases](https://github.com/departures-mil/kalite-teskilati/releases/latest) sayfasından `KaliteTeskilati-<sürüm>-win-setup.exe`
dosyasını indirip açın. Sonraki sürümler programın içinden gelir.

## Geliştirme

```
npm ci
npm start          # geliştirme penceresi
npm test           # veri ve dil testleri, Wi-Fi taşıyıcısı, Electron açılış testi
node tools/surum.js 1.0.1   # sürümü değiştirir (package.json + www/surum.js); release-notes.json'a notu ekleyin
git tag v1.0.1 && git push --tags   # CI: test → kurulum + app.asar → yamalar → GitHub Release
```

Ortak çekirdek (`cekirdek/`, `www/cekirdek/`) [ortak-cekirdek](https://github.com/departures-mil/ortak-cekirdek) deposundan
kopyalanır; burada değiştirilmez. Sürümü `cekirdek/VERSION` dosyasındadır.
