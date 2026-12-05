# Halaman Permintaan Maaf

## Struktur
- index.html : kerangka halaman (jarang perlu diubah)
- config.js  : SEMUA teks dan path media ada di sini
- style.css  : warna dan tampilan
- script.js  : logika perpindahan layar
- assets/    : tempat GIF, video, dan musik

## Cara mengganti
1. Buka config.js, ubah penerima, pengirim, dan teks surat.
2. Taruh GIF/video di assets/, lalu isi path-nya, misalnya bunga.media = "assets/bunga.mp4".
3. Kosongkan media ("") untuk memakai gambar bawaan.

## Mencoba di komputer
Klik dua kali index.html, atau jalankan: python3 -m http.server lalu buka http://localhost:8000

## Hosting
Unggah SEMUA isi folder ini (bukan zip-nya) ke hosting statis, misalnya:
Netlify Drop, Vercel, GitHub Pages, atau Cloudflare Pages.
Catatan: font memakai Google Fonts, jadi perlu internet. Tanpa internet, tampilan memakai font cadangan.
