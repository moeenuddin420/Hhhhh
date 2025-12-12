importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

// 1. Initialize Firebase Config
firebase.initializeApp({
    apiKey: "AIzaSyAafXkJwyZ5F7Xuax0VktZ9cpqWD4oCvxU",
    authDomain: "tournament-97743.firebaseapp.com",
    projectId: "tournament-97743",
    messagingSenderId: "584797187828",
    appId: "1:584797187828:web:4c643f83dfd9b700adb8a1"
});

// 2. Background Notification Handler
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: 'https://cdn-icons-png.flaticon.com/512/11482/11482650.png'
    };
    self.registration.showNotification(notificationTitle, notificationOptions);
});

// 3. PWA Install Logic (Caching)
// We only cache the shell. Firestore data is fetched live.
const CACHE_NAME = 'gzone-core-v1';
const urlsToCache = [
    './',
    './index.html',
    './manifest.json'
];

self.addEventListener('install', (event) => {
    self.skipWaiting(); // Forces this SW to become active immediately
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(urlsToCache);
        })
    );
});

self.addEventListener('activate', (event) => {
    self.clients.claim(); // Controls open pages immediately
});

// 4. Fetch Handler (CRITICAL for "Add to Home Screen" prompt)
self.addEventListener('fetch', (event) => {
    // We let network handle requests first (Network First strategy for dynamic app)
    // If offline, we try cache.
    event.respondWith(
        fetch(event.request).catch(() => {
            return caches.match(event.request);
        })
    );
});