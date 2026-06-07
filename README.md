# 🏥 Sistem Informasi Posyandu

> **⚠️ DISCLAIMER: Proyek ini dibuat untuk keperluan edukasi/tugas kuliah saja (Educational Purpose Only). Tidak dimaksudkan untuk penggunaan produksi atau pengelolaan data medis nyata.**

Aplikasi web full-stack untuk mengelola data Posyandu (Pos Pelayanan Terpadu), mencakup manajemen data posyandu, bayi & balita, serta riwayat vaksinasi.

Dibuat sebagai tugas Tugas Besar 2 mata kuliah **Basis Data** — Semester 4.

---

## 📸 Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 📊 **Dashboard** | Ringkasan statistik, 6 diagram interaktif (Chart.js), dan quick links |
| 🏥 **Data Posyandu** | Tabel data posyandu dengan pencarian dan filter berdasarkan warna |
| 👶 **Data Bayi & Balita** | Daftar bayi/balita dengan format tanggal dan badge gender |
| 💉 **Riwayat Vaksinasi** | Catatan vaksinasi lengkap dengan informasi dosis dan efek samping |
| 🎨 **Filter Warna** | Filter posyandu berdasarkan kategori warna via URL parameter |

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| **Frontend** | React 19, Vite, React Router, Chart.js, Axios |
| **Backend** | Node.js, Express.js 5, CORS |
| **Database** | MariaDB / MySQL (mysql2) |
| **Styling** | Vanilla CSS — Desain teal-coral-gold dengan colored glow shadows |

## 📁 Struktur Proyek

```
aplikasi-posyandu/
├── 📄 README.md              ← File ini
├── 📄 DESIGN.md              ← Design system reference
├── 🚀 start.bat              ← Script launcher (Windows)
│
├── 📂 backend-posyandu/      ← REST API Server
│   ├── server.js             ← Express routes & endpoints
│   ├── db.js                 ← Koneksi database MariaDB
│   ├── .env                  ← Konfigurasi environment
│   └── package.json
│
└── 📂 frontend-posyandu/     ← React SPA
    ├── src/
    │   ├── services/api.js   ← Axios API service
    │   ├── components/       ← Sidebar, StateDisplays
    │   ├── pages/            ← Dashboard, Posyandu, BayiBalita, Vaksin
    │   ├── index.css         ← Design system tokens
    │   └── App.css           ← Component styles
    └── package.json
```

## 🚀 Cara Menjalankan

### Prasyarat

- **Node.js** v18+ dan npm
- **MariaDB** atau **MySQL** yang sudah berjalan
- Database `db_posyandu_kelompok6` sudah dibuat dan diisi

### 1. Setup Database

Pastikan MariaDB/MySQL berjalan dan buat database sesuai skema yang dibutuhkan.

### 2. Konfigurasi Backend

Buat file `.env` di folder `backend-posyandu/`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=db_posyandu_kelompok6
DB_PORT=3306
PORT=3000
```

### 3. Install Dependencies

```bash
# Backend
cd backend-posyandu
npm install

# Frontend
cd ../frontend-posyandu
npm install
```

### 4. Jalankan Aplikasi

**Opsi A — Menggunakan script launcher (Windows):**

```bash
# Double-click atau jalankan dari terminal:
start.bat
```

Ini akan membuka 2 CMD window terpisah untuk backend dan frontend.

**Opsi B — Manual di 2 terminal:**

```bash
# Terminal 1 — Backend (port 3000)
cd backend-posyandu
npm start

# Terminal 2 — Frontend (port 5173)
cd frontend-posyandu
npm run dev
```

### 5. Buka Aplikasi

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:3000](http://localhost:3000)

## 📡 API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/` | Tes server |
| `GET` | `/cek-db` | Tes koneksi database |
| `GET` | `/posyandu` | Semua data posyandu |
| `GET` | `/posyandu/warna/:warna` | Posyandu berdasarkan warna |
| `GET` | `/bayi-balita` | Semua data bayi & balita |
| `GET` | `/riwayat-vaksin` | Riwayat vaksinasi (JOIN) |

## 📊 Dashboard Diagrams

Dashboard menampilkan 6 diagram interaktif:

1. 🍩 **Doughnut** — Distribusi posyandu per warna
2. 📊 **Bar Chart** — Pemberian per jenis vaksin (grouped)
3. 📈 **Area Line** — Tren vaksinasi per bulan
4. 🥧 **Pie Chart** — Distribusi gender bayi/balita
5. 📊 **Bar Chart** — Distribusi dosis vaksin
6. 🍩 **Doughnut** — Proporsi efek samping vaksin

---

## ⚠️ Disclaimer

```
Proyek ini dibuat HANYA untuk keperluan edukasi dan tugas kuliah.

❌ TIDAK untuk penggunaan produksi
❌ TIDAK untuk mengelola data medis/kesehatan nyata
❌ TIDAK ada implementasi keamanan tingkat produksi
❌ TIDAK ada autentikasi atau otorisasi pengguna

Data yang digunakan adalah data dummy untuk keperluan demonstrasi.
Pengembang tidak bertanggung jawab atas penggunaan di luar konteks edukasi.
```

## 📝 Lisensi

Proyek ini bersifat **educational only** — dibuat untuk tugas kuliah Basis Data Semester 4.

---

<p align="center">
  Made with ❤️ for Tugas Besar 2 — Basis Data
</p>
