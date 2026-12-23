# Kaculmusic — YouTube Edition

Music discovery web app with YouTube search, thumbnail cover art, favorites, custom playlists, and official YouTube embedded playback. Silver-black UI for mobile and desktop.

## Fitur
- Pencarian judul lagu/artis di YouTube.
- Cover tiap hasil diambil dari thumbnail YouTube.
- Favorit dan playlist tersimpan di browser (localStorage).
- Pemutar YouTube resmi dengan opsi tampilkan/kecilkan video.
- `settings.js` punya komentar untuk pengaturan yang mudah diedit.
- API key disimpan server-side pada `api/search.js`, bukan di frontend.

## Batasan penting
YouTube Data API memberikan metadata dan thumbnail, bukan URL stream atau file MP3/MP4 langsung. Project ini tidak mengekstrak/ripping audio atau video. Playback memakai pemutar resmi YouTube; memilih lagu hanya menyiapkan video, dan tombol “Tampilkan video” memulai pemutaran. Video tidak diputar secara tersembunyi. Untuk file MP3/MP4 milikmu sendiri atau berlisensi, web bisa dikembangkan agar memutar URL media yang sah.

## Jalankan lokal
1. Install Node.js.
2. Jalankan `npm install`.
3. Salin `.env.example` menjadi `.env.local`, isi `YOUTUBE_API_KEY` dengan API key milikmu.
4. Jalankan `npm run dev`, lalu buka URL lokal yang diberikan Vercel CLI. Jangan buka HTML langsung dengan `file://`.

## Aktifkan API
Di Google Cloud Console, aktifkan YouTube Data API v3 dan batasi API key agar hanya dapat menggunakan API tersebut. Untuk aplikasi ini, masukkan key di `.env.local` (lokal) atau Vercel → Project Settings → Environment Variables dengan nama `YOUTUBE_API_KEY`.

## Deploy Vercel
1. Upload project ke Git dan import ke Vercel.
2. Tambahkan `YOUTUBE_API_KEY` di Environment Variables.
3. Deploy. Tes endpoint `/api/search?q=official%20audio`.
4. Jangan commit file `.env.local` atau menaruh key asli di `settings.js`, `app.js`, atau HTML.

## Kredit
Developer: ByannZ
Saluran Official: https://whatsapp.com/channel/0029VbAX53w4NVigH0UJZt0q
Instagram Owner: https://www.instagram.com/yanzftl?fqnt=MXl6d25uOWw5eG9s
YouTube Owner: https://youtube.com/@nxgizan6437?si=EbN-9rOahGBv16uS
