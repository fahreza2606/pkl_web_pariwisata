# Visit Jawa Tengah / Jateng Explore

Portal pariwisata, kuliner legendaris, dan biro perjalanan terverifikasi se-Provinsi Jawa Tengah dengan arsitektur **HTML5, Tailwind CSS (CDN), & Vanilla JavaScript (ES6+ Modular)**.

## Arsitektur & Struktur Folder

```
├── index.html                  # App shell, Tailwind CSS CDN, Google Fonts, Dark Mode guard
├── server.mjs                  # Static HTTP server zero-dependency (Node.js)
├── package.json                # Script `npm run dev` / `npm start`
└── src/
    ├── data/
    │   ├── schema.js           # Konstanta wilayah, kategori, mood, fasilitas, titik awal manual
    │   ├── destinations.js     # 18 destinasi se-Jawa Tengah dgn koordinat lat/lng asli
    │   ├── culinary.js         # 10 kuliner & oleh-oleh + rekomendasi warung legendaris
    │   └── agencies.js         # 5 biro perjalanan terverifikasi & 6 paket wisata relasional
    ├── core/
    │   ├── geo.js              # Rumus Haversine, Google Maps URL, & HTML5 Geolocation
    │   ├── storage.js          # Manajemen state localStorage (Theme, Wishlist, History, Lokasi)
    │   ├── filters.js          # Filter/sort engine, Smart Personalization, & Smart Cross-Linking
    │   └── router.js           # Lightweight SPA hash router (#/, #/destinasi, #/kuliner, #/biro, #/tentang)
    ├── ui/
    │   ├── icons.js            # Registry ikon Lucide SVG
    │   ├── helpers.js          # Format Rupiah, fallback SVG gambar, Skeleton Loading, Empty State
    │   ├── toast.js            # Sistem notifikasi toast
    │   ├── navbar.js           # Glassmorphism Navbar + Dark Mode + Quick GPS + Wishlist badge
    │   ├── footer.js           # Footer editorial
    │   ├── card.js             # Unified 16:9 Card System
    │   ├── detailModal.js      # Modal Detail Destinasi (Galeri, Fasilitas, Peta, Cross-Linking 3 Tab)
    │   ├── tripDrawer.js       # Slide-over Drawer "Rencana Liburanku" + Bagikan WhatsApp
    │   └── locationModal.js    # Pengaturan GPS & Fallback Dropdown Lokasi Manual
    ├── pages/
    │   ├── home.js             # Beranda (Hero Smart Search, Wilayah, Mood, Personalization, Highlights)
    │   ├── destinations.js     # Direktori Tempat Pariwisata (Multi-filter & Radius Jarak)
    │   ├── culinary.js         # Direktori Kuliner & Oleh-Oleh
    │   ├── agencies.js         # Direktori Biro Perjalanan & Paket (Accordion + WhatsApp Booking)
    │   └── about.js            # Tentang Kami, Animated Counter, Tim, & Form Usulan Tervalidasi
    └── app.js                  # Entry point & orkestrasi event
```

## Cara Menjalankan

Karena menggunakan ES6 Modules (`<script type="module">`), jalankan melalui server HTTP lokal:

```bash
node server.mjs
```

Lalu buka `http://127.0.0.1:3000` di browser.
