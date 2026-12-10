const C = "bjj-atlas-v9-0";
const IMG = ["./img/pos-back.jpg", "./img/pos-closed.jpg", "./img/pos-fhl.jpg", "./img/pos-half.jpg", "./img/pos-kob.jpg", "./img/pos-legs.jpg", "./img/pos-mount.jpg", "./img/pos-ns.jpg", "./img/pos-open.jpg", "./img/pos-side.jpg", "./img/pos-stand.jpg", "./img/pos-turtle.jpg"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(["./", "./index.html", "./manifest.json", "./icon-512.png", "./icon-maskable-512.png", ...IMG]))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))));
self.addEventListener("fetch", e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
