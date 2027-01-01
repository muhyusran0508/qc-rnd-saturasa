// Membuat aplikasi bisa dibuka offline. Halaman selalu diambil dari internet dulu,
// jadi versi baru di GitHub Pages sampai ke tablet tanpa mengubah berkas ini.
// Letakkan di folder yang sama dengan index.html. Tiap tablet perlu membuka aplikasi sekali saat online.
const CACHE = 'qc-rnd-saturasa', HALAMAN = new URL('./', self.location).href, TUNGGU = 4000;
// Pustaka Firebase tidak pernah berubah isinya, versinya ada di nama folder.
const PUSTAKA = ['app', 'auth', 'firestore'].map(n => new URL(`vendor/firebase-13.5.1/firebase-${n}-compat.js`, HALAMAN).href);

self.addEventListener('install', e => {
  e.waitUntil(ambil().then(r => { if (!r) throw new Error('Halaman gagal diunduh'); })
    .then(async () => (await caches.open(CACHE)).addAll(PUSTAKA)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const tersimpan = async () => (await caches.open(CACHE)).match(HALAMAN);

// Unduh halaman lalu simpan. Jawaban rusak (404, halaman login wifi) tidak boleh menimpa salinan yang baik.
async function ambil() {
  const r = await fetch(HALAMAN, { cache: 'no-cache' });
  if (!r.ok || r.redirected || !(r.headers.get('content-type') || '').includes('text/html')) return null;
  await (await caches.open(CACHE)).put(HALAMAN, r.clone());
  return r;
}

// Kabari halaman yang masih terbuka kalau isinya sudah tertinggal.
async function cekBaru() {
  const lama = await tersimpan(), baru = await ambil();
  if (!lama || !baru || await lama.text() === await baru.text()) return;
  for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage('versi-baru');
}

async function buka(e) {
  const lama = await tersimpan();
  if (!lama) return fetch(e.request);
  const isi = lama.clone().text();
  let telat = false;
  const unduh = ambil().catch(() => null);
  // Internet lambat: tampilkan salinan dulu, unduhan tetap dilanjutkan di belakang.
  e.waitUntil(unduh.then(async r => {
    if (!telat || !r || await r.text() === await isi) return;
    const c = await self.clients.get(e.resultingClientId);
    if (c) c.postMessage('versi-baru');
  }));
  const r = await Promise.race([unduh, new Promise(s => setTimeout(s, TUNGGU, 'telat'))]);
  if (r === 'telat') telat = true;
  return r && r !== 'telat' ? r : lama;
}

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (PUSTAKA.includes(u.href)) return e.respondWith(caches.match(u.href).then(r => r || fetch(e.request)));
  if (e.request.mode !== 'navigate' || (u.origin + u.pathname).replace(/index\.html$/, '') !== HALAMAN) return;
  e.respondWith(buka(e));
});
self.addEventListener('message', e => { if (e.data === 'cek-versi') e.waitUntil(cekBaru().catch(() => {})); });
