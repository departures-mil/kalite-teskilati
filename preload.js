// Kalite Teşkilatı — preload.
// window.fcHost (ortak çekirdek: pencere düğmeleri, güncelleme, asistan paylaşımı) + window.fcYerelZeka (çevrimdışı yapay zekâ)
// + window.electronAPI (uygulama verisi, yedek dosyası, yazdırma, Wi-Fi eşitleme taşıyıcısı).
const { contextBridge, ipcRenderer } = require('electron');
const os = require('os');
require('./cekirdek/electron/fc-preload.js');
try { require('./cekirdek/yerel-zeka/fc-yerel-zeka-preload').expose(contextBridge, ipcRenderer); } catch (e) { /* yerel zekâ yoksa program yine çalışır */ }

contextBridge.exposeInMainWorld('electronAPI', {
  shell: 'fc',
  computer: os.hostname(),
  loadData: () => ipcRenderer.invoke('data:load'),
  saveData: (json) => ipcRenderer.invoke('data:save', json),
  saveFile: (opts) => ipcRenderer.invoke('file:save', opts),
  openFile: (opts) => ipcRenderer.invoke('file:open', opts),
  print: () => ipcRenderer.invoke('app:print'),
  lan: {
    durum: () => ipcRenderer.invoke('lan:durum'),
    ayar: (o) => ipcRenderer.invoke('lan:ayar', o),
    yayinla: (json) => ipcRenderer.invoke('lan:yayinla', json),
    cek: (id) => ipcRenderer.invoke('lan:cek', id),
    gonder: (id, json) => ipcRenderer.invoke('lan:gonder', id, json),
    gelen: () => ipcRenderer.invoke('lan:gelen'),
    ekle: (ip) => ipcRenderer.invoke('lan:ekle', ip)
  }
});
