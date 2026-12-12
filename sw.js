/* Paying Attention — service worker (cache-first, works offline after first visit) */
var CACHE = "paying-attention-v6";
var ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./materials/content.js",
  "./materials/lab.ipynb",
  "./materials/lecture-notes.docx",
  "./materials/lecture-notes.pdf",
  "./materials/slides.pptx",
  "./materials/slides.pdf",
  "./materials/slides/slide-01.jpg",
  "./materials/slides/slide-02.jpg",
  "./materials/slides/slide-03.jpg",
  "./materials/slides/slide-04.jpg",
  "./materials/slides/slide-05.jpg",
  "./materials/slides/slide-06.jpg",
  "./materials/slides/slide-07.jpg",
  "./materials/slides/slide-08.jpg",
  "./materials/slides/slide-09.jpg",
  "./materials/slides/slide-10.jpg",
  "./materials/slides/slide-11.jpg",
  "./materials/slides/slide-12.jpg",
  "./materials/slides/slide-13.jpg",
  "./materials/slides/slide-14.jpg",
  "./materials/slides/slide-15.jpg",
  "./materials/slides/slide-16.jpg",
  "./materials/slides/slide-17.jpg",
  "./materials/slides/slide-18.jpg",
  "./materials/slides/slide-19.jpg",
  "./materials/slides/slide-20.jpg"
];

self.addEventListener("install", function(event){
  event.waitUntil(
    caches.open(CACHE).then(function(cache){
      return cache.addAll(ASSETS.map(function(u){ return new Request(u, { cache: "reload" }); }));
    }).then(function(){
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        if(k !== CACHE){ return caches.delete(k); }
      }));
    }).then(function(){
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function(event){
  if(event.request.method !== "GET"){ return; }
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function(cached){
      if(cached){ return cached; }
      return fetch(event.request);
    })
  );
});
