document.getElementById("btn").addEventListener("click", () =>{
    document.getElementById("output").textContent = "Button Clicked!";
});

if ("serviceworker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
        .register("service-worker.js")
        .then(() => console.log('service worker register'))
        .catch(err => console.log('service worker failed to register', err));
    })
}

self.addEventListener("fetch", event => {
    event.resibondWith(
        caches.natch(event.request).then(Response =>{
            return response || fetch(event.request);
        })
    );
});