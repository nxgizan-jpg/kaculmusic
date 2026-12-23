# Kaculmusic

Aplikasi web pemutar musik dengan UI silver-black yang terang, login Google melalui Firebase Authentication, daftar lagu demo, favorit sementara, dan kontrol pemutar.

## Struktur file

- `index.html` — struktur halaman login dan pemutar.
- `style.css` — seluruh gaya responsif.
- `app.js` — login Google, status auth, render daftar lagu, dan player.
- `settings.js` — pengaturan yang mudah diganti, lengkap dengan komentar.
- `media/` — gambar login, avatar, dan cover contoh; ganti gambar di folder ini.
- `api/songs.js` — backend Vercel untuk integrasi API lagu tanpa membocorkan API key.

## Jalankan lokal

Karena aplikasi memakai ES Modules, jangan buka `index.html` langsung dengan `file://`.

1. Install Node.js.
2. Buka terminal di folder proyek.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Buka alamat lokal yang ditampilkan Vercel CLI.

Login Firebase membutuhkan koneksi internet.

## Pengaturan Firebase Google Login

1. Buka Firebase Console → Authentication → Sign-in method.
2. Aktifkan **Google**.
3. Buka Authentication → Settings → Authorized domains.
4. Tambahkan domain lokal yang digunakan dan domain deploy Vercel.
5. Konfigurasi web Firebase sudah dimasukkan ke `settings.js`. Firebase web config memang dipakai oleh browser; atur pembatasan dan aturan keamanan di Firebase Console. Jangan pernah menaruh service-account private key di frontend.

## API lagu dan keamanan

API key lagu tidak dimasukkan ke `settings.js`, `app.js`, atau HTML. Tambahkan key melalui Vercel → Project → Settings → Environment Variables dengan nama `EPIDEMIC_API_KEY`. Untuk lokal, salin `.env.example` menjadi `.env.local` dan isi key asli.

`api/songs.js` adalah kerangka backend aman, bukan integrasi API provider yang sudah selesai. Endpoint resmi, metode autentikasi, dan pemetaan respons harus disesuaikan dengan dokumentasi resmi penyedia API yang kamu gunakan. Jangan menebak endpoint. Setelah backend mengembalikan `{ "songs": [...] }`, frontend akan memakai data tersebut. Setiap item lagu sebaiknya berbentuk:
`{ "id": "id-unik", "title": "Judul", "artist": "Artis", "album": "Album", "cover": "URL-gambar", "audio": "URL-audio" }`

Gunakan hanya audio/gambar yang kamu punya hak untuk diputar atau yang memang disediakan sesuai lisensi. URL SoundHelix di `settings.js` hanyalah audio demo untuk menguji player, bukan katalog lagu Epidemic Sound.

## Deploy ke Vercel

1. Upload folder ini ke repository Git.
2. Import repository ke Vercel.
3. Tambahkan `EPIDEMIC_API_KEY` di Environment Variables (jangan tulis nilai key di source code).
4. Deploy, lalu masukkan domain deploy ke Firebase Authorized domains.
5. Lengkapi `api/songs.js` dengan endpoint resmi provider dan deploy ulang.

## Kredit

- Developer: ByannZ
- Saluran Official: https://whatsapp.com/channel/0029VbAX53w4NVigH0UJZt0q
- Instagram Owner: https://www.instagram.com/yanzftl?fqnt=MXl6d25uOWw5eG9s
- YouTube Owner: https://youtube.com/@nxgizan6437?si=EbN-9rOahGBv16uS
