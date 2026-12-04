/*! © 2026 עידן עמוס (Idan Amos). כל הזכויות שמורות. All rights reserved.
 *  אין להעתיק, להפיץ, לשנות או לעשות שימוש מסחרי בקוד זה ללא אישור מראש ובכתב מעידן עמוס.
 *  No copying, distribution, modification or commercial use without prior written permission from Idan Amos. */
// Service worker מינימלי: מאפשר התקנה למסך הבית; תמיד מנסה רשת קודם (הנתונים תמיד עדכניים)
const C = 'sb-shell-v10';
const SHELL = ['index.html', 'app.js', 'manifest-admin.webmanifest', 'w.html', 'worker.js', 'shared.js', 'styles.css', 'config.js', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/videos/')) return; // סרטונים: ישירות מהרשת (בקשות טווח), בלי מטמון
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
