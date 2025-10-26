const CACHE_NAME = 'my-iptv-app-cache-v1';
const urlsToCache = [
    '/',
    'index.html',
    // أضف هنا مسارات ملفات CSS و JS الرئيسية
    'https://vjs.zencdn.net/8.10.0/video-js.css',
    'https://unpkg.com/@videojs/themes@1/dist/city/index.css',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
    'https://vjs.zencdn.net/8.10.0/video.min.js',
    'https://unpkg.com/@videojs/http-streaming/dist/videojs-http-streaming.min.js',
    // يمكنك إضافة صور رئيسية مثل اللوجو
    'images/logo.png',
    'images/profile-icon.png'
];

// عند "تثبيت" الـ Service Worker، قم بتخزين الملفات
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

// عند طلب أي ملف، حاول إحضاره من الـ Cache أولاً
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});