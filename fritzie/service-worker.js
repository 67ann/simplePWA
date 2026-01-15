const CACHE_NAME = 'simple-pwe-cache-v1';
const urIsToCashe = [
    "/index.html",
    "/style.css",
    "/app.js"
];


self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            return cache.addAll(urIsToCashe);
        })
    );
});