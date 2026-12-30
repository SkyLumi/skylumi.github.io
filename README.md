# Portfolio — Syahrial Rafky

Situs portofolio statis dengan tema kartun terang penuh warna, dan
dukungan dwibahasa Indonesia/Inggris.

## Struktur

```
portfolio/
├── index.html              # markup + kunci terjemahan (data-i18n)
├── games.html              # galeri 24 tangkapan layar game edukasi + PDF
├── src/                    # ikon kontak, tangkapan layar game, PDF, gambar proyek lama
└── assets/
    ├── css/style.css       # tema kartun terang + animasi
    ├── img/                # aset game asli (itch.io arerumi) + stiker + logo AreRumi
    ├── src/                # sumber stiker PhotoCraft (.pcraft)
    └── js/
        ├── app.js          # i18n (kedua halaman), reveal, progress bar, mata kucing
        └── games.js        # lightbox galeri
```

## Menjalankan

Situs statis murni, tanpa build. Bisa dibuka langsung di browser atau disajikan
oleh server statis apa pun (misal `python3 -m http.server`).

## Menyesuaikan konten

Semua teks ada di `assets/js/app.js`, objek `I18N` (kunci `id` dan `en`).
Tautan kontak ada di `index.html`, section `#contact` dan footer.

## Catatan

- Tanpa emoji; ilustrasi SVG inline, palet cream + kuning/pink/biru/mint/oranye.
- Maskot hero digambar ulang dari logo AreRumi; `arerumi-logo.webp` dan `arerumi-favicon.png` dari logo asli.
- Header beranda hanya memuat dua tautan: About dan Project. Galeri game dibuka dari kartu di section Proyek.
- Animasi pembuka (logo AreRumi muncul, lalu persegi kiri-kanan menjauh) hanya di beranda, saat datang dari luar situs. Klik, tombol, atau gulir untuk melewati.
- Kalau `style.css` atau `app.js` berubah, naikkan `?v=` di `index.html` supaya tidak tertahan cache.
- Animasi dimatikan otomatis saat `prefers-reduced-motion` aktif.
