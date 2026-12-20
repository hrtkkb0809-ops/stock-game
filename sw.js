/* Trade Future service worker: network-first so updates and the 10s auth-code refresh always reach the network; no stale caching. */
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(clients.claim());});
self.addEventListener('fetch',function(e){e.respondWith(fetch(e.request));});
