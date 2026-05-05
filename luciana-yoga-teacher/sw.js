const CACHE_NAME = 'luciana-yoga-v1';
const ASSETS_TO_CACHE = [
  '/',

];

// Instalação do Service Worker e cache inicial dos assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Arquivos em cache com sucesso.');
        return cache.addAll(ASSETS_TO_CACHE);
      })
  );
});

// Interceptação das requisições (Cache-First com fallback para rede)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Retorna o cache se existir, caso contrário busca na rede
        return response || fetch(event.request);
      })
  );
});

// Atualização e limpeza de caches antigos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});


