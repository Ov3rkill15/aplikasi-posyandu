# 📂 Frontend Posyandu — React SPA

> ⚠️ **Educational Purpose Only** — Proyek ini untuk tugas kuliah, bukan penggunaan produksi.

Single Page Application untuk Sistem Informasi Posyandu menggunakan React + Vite.

## Tech Stack

- **Framework**: React 19 + Vite
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **Charts**: Chart.js + react-chartjs-2
- **Styling**: Vanilla CSS (Teal-Coral-Gold Design System)

## Halaman

| Route | Komponen | Deskripsi |
|-------|----------|-----------|
| `/` | Dashboard | Statistik, 6 diagram interaktif, quick links |
| `/posyandu` | PosyanduList | Tabel posyandu + search + filter warna |
| `/posyandu/warna/:warna` | PosyanduByWarna | Filter berdasarkan warna (URL params) |
| `/bayi-balita` | BayiBalitaList | Data bayi & balita dengan format pintar |
| `/riwayat-vaksin` | RiwayatVaksin | Riwayat vaksinasi dengan badge berwarna |

## Struktur Folder

```
src/
├── main.jsx                  # React entry point
├── index.css                 # Design system tokens & animasi
├── App.jsx                   # Router + Layout
├── App.css                   # Component & chart styles
├── services/
│   └── api.js                # Axios API service layer
├── components/
│   ├── Sidebar.jsx           # Navigasi sidebar
│   └── StateDisplays.jsx     # Loading, Error, Empty states
└── pages/
    ├── Dashboard.jsx         # Dashboard + 6 charts
    ├── PosyanduList.jsx      # List posyandu
    ├── PosyanduByWarna.jsx   # Filter by warna
    ├── BayiBalitaList.jsx    # List bayi & balita
    └── RiwayatVaksin.jsx     # Riwayat vaksin
```

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`.

> ⚠️ Pastikan backend sudah berjalan di `http://localhost:3000` sebelum membuka frontend.

### 3. Build untuk Produksi

```bash
npm run build
```

Output build ada di folder `dist/`.

## Design System

Mengadaptasi palet warna dari `DESIGN.md`:

| Warna | Hex | Penggunaan |
|-------|-----|------------|
| 🟢 Primary Teal | `#2BA8A2` | Sidebar, badge, glow shadows |
| 🟠 Coral | `#EF6C4A` | Warning, aksen bayi & balita |
| 🟡 Accent Gold | `#FFD23F` | CTA buttons, highlights |
| 🔵 Sky Blue | `#5DADE2` | Info badges, focus states |
| ⬜ Cream | `#FFF8E7` | Input backgrounds |

---

> 📝 Bagian dari proyek [Sistem Informasi Posyandu](../README.md) — Tugas Besar 2 Basis Data
