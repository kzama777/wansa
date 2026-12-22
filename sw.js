/* Wansa: notifications only. Nothing is cached, so the app is always the latest version. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(m.t || 'ونسة', { body: m.b || 'فيه جديد في مجموعتك', tag: m.tag || 'wansa', renotify: true, icon: 'icon-192.png', dir: 'rtl', lang: 'ar', data: { p: m.p || 'home', g: m.g || '', r: m.r || '' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {}, n = [d.p, d.g, d.r].join('~');
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }), c = all.find(x => x.url.startsWith(self.registration.scope));
    if (c) { c.postMessage({ note: n }); try { await c.focus(); } catch {} return; }
    await self.clients.openWindow('./?n=' + encodeURIComponent(n));
  })());
});
