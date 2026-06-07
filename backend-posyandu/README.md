# 📂 Backend Posyandu — REST API

> ⚠️ **Educational Purpose Only** — Proyek ini untuk tugas kuliah, bukan penggunaan produksi.

REST API server untuk Sistem Informasi Posyandu menggunakan Express.js dan MariaDB.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5
- **Database**: MariaDB / MySQL (via `mysql2`)
- **Lainnya**: CORS, dotenv, nodemon (dev)

## Endpoints

| Method | Route | Deskripsi |
|--------|-------|-----------|
| `GET` | `/` | Cek status server |
| `GET` | `/cek-db` | Cek koneksi database |
| `GET` | `/posyandu` | Ambil semua data posyandu |
| `GET` | `/posyandu/warna/:warna` | Filter posyandu berdasarkan warna |
| `GET` | `/bayi-balita` | Ambil semua data bayi & balita |
| `GET` | `/riwayat-vaksin` | Ambil riwayat vaksinasi (JOIN 3 tabel) |

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Konfigurasi Environment

Buat file `.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=db_posyandu_kelompok6
DB_PORT=3306
PORT=3000
```

### 3. Jalankan Server

```bash
# Production
npm start

# Development (dengan hot-reload)
npm run dev
```

Server akan berjalan di `http://localhost:3000`.

## Contoh Response

```json
{
  "message": "Data posyandu berhasil diambil",
  "data": [
    {
      "kode_posyandu": "P001",
      "nama_posyandu": "Posyandu Melati",
      "warna": "Merah",
      "alamat": "Jl. Melati No. 1"
    }
  ]
}
```

---

> 📝 Bagian dari proyek [Sistem Informasi Posyandu](../README.md) — Tugas Besar 2 Basis Data
