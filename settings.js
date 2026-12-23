/*
  KACULMUSIC SETTINGS
  File ini untuk pengaturan tampilan dan Firebase yang mudah ditemukan.

  Ganti APP_NAME untuk mengubah nama aplikasi.
  Ganti LOGIN_BACKGROUND untuk memakai gambar login sendiri (letakkan file di folder media/).
  Ganti DEVELOPER_NAME untuk mengubah kredit developer.
  Firebase config di bawah adalah konfigurasi web project milikmu.
  API lagu rahasia JANGAN ditaruh di file ini karena file frontend dapat dilihat semua orang.
  Simpan API key lagu di Environment Variables Vercel dengan nama EPIDEMIC_API_KEY.
*/
export const SETTINGS = {
  APP_NAME: "Kaculmusic",
  DEVELOPER_NAME: "ByannZ",
  LOGIN_BACKGROUND: "media/login-background.jpg",
  FIREBASE: {
    apiKey: "AIzaSyAbUxVxAh9nvV1tBMcyjBELcVbLREKTgCY",
    authDomain: "kaculmusic.firebaseapp.com",
    projectId: "kaculmusic",
    storageBucket: "kaculmusic.firebasestorage.app",
    messagingSenderId: "263966360345",
    appId: "1:263966360345:web:24bc6fb9b22390cce9fb88",
    measurementId: "G-V1ESBP9WN3"
  },
  // API backend aman. Di local, gunakan server yang mendukung folder /api.
  SONGS_ENDPOINT: "/api/songs",
  // Lagu contoh hanya untuk demonstrasi UI. Ganti dengan lagu berlisensi/URL resmi milikmu.
  DEMO_SONGS: [
    { id: "demo-1", title: "Midnight Drive", artist: "Kaculmusic Demo", album: "Silver Sessions", cover: "media/cover-1.svg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: "demo-2", title: "Soft Focus", artist: "Kaculmusic Demo", album: "Silver Sessions", cover: "media/cover-2.svg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: "demo-3", title: "Afterglow", artist: "Kaculmusic Demo", album: "Silver Sessions", cover: "media/cover-3.svg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { id: "demo-4", title: "Cloud Nine", artist: "Kaculmusic Demo", album: "Silver Sessions", cover: "media/cover-4.svg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
  ]
};
