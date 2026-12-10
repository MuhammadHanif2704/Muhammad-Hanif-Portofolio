# Personal Portfolio — Muhammad Hanif

Website portofolio personal **Muhammad Hanif** (Software Developer | Web & Mobile Developer) yang dibangun dengan pendekatan desain **Modern Tech Editorial** menggunakan HTML5, CSS3 modular, dan Vanilla JavaScript (ES6+).

## Struktur Proyek

```text
.
├── index.html
├── assets/
│   ├── documents/
│   │   └── CV_Muhammad_Hanif.pdf
│   ├── icons/
│   │   ├── favicon.svg
│   │   └── *.svg (20+ logo teknologi original)
│   └── images/
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── animations.js
│   └── navigation.js
└── README.md
```

## Menjalankan Secara Lokal

Karena `js/main.js` menggunakan ES Modules (`type="module"`), jalankan melalui local HTTP server:

```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.

## Fitur Utama

- **Navigasi Sticky & Responsif**: Indikator section aktif otomatis, animasi garis bawah, dan menu drawer mobile yang aksesibel.
- **Hero Editorial & Panel Arsitektur Interaktif**: Pergantian layer Web, Mobile, dan Database/API serta akses langsung ke proyek, CV PDF, GitHub, dan Email.
- **Featured Projects**: Variasi layout untuk StockFlow (Featured Utama dengan UI mockup interaktif), Courier Delivery Application (PKL PT Gema Cipta Asia dengan simulasi mobile), FinTrack (dengan tautan Live Demo `https://fintrack-go.freedev.app`), dan Electricity Postpaid Payment System (dengan pratinjau konsol & skema 7 tabel).
- **Interactive Logo Showcase**: 20 logo teknologi SVG asli sesuai warna brand masing-masing beserta filter kategori.
- **Sertifikasi & Kontak**: Daftar 10 sertifikasi & pelatihan dengan filter tahun serta aksi langsung Email, WhatsApp, dan GitHub.
