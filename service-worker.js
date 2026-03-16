self.addEventListener('install', event => {
  console.log('Service Worker installato');
});

self.addEventListener('fetch', event => {
  // semplice pass-through, non blocca la tua webapp
});