self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function (e) {
  var d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || "ET DÜNYAM", { body: d.body || "", tag: d.tag || "etd", icon: "icon-192.png", badge: "icon-192.png", renotify: true }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (l) {
    for (var i = 0; i < l.length; i++) if ("focus" in l[i]) return l[i].focus();
    return self.clients.openWindow(self.registration.scope);
  }));
});
