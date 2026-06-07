const express = require("express");
const cors = require("cors");
const db = require("./db");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Tes server
app.get("/", (req, res) => {
  res.json({
    message: "API Posyandu berjalan",
  });
});

// Tes koneksi database
app.get("/cek-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT DATABASE() AS database_aktif");
    res.json({
      message: "Koneksi database berhasil",
      data: rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Koneksi database gagal",
      error: error.message,
    });
  }
});

// GET semua posyandu
app.get("/posyandu", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM POSYANDU");
    res.json({
      message: "Data posyandu berhasil diambil",
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal mengambil data posyandu",
      error: error.message,
    });
  }
});

// GET posyandu berdasarkan warna
app.get("/posyandu/warna/:warna", async (req, res) => {
  try {
    const { warna } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM POSYANDU WHERE warna = ?",
      [warna]
    );

    res.json({
      message: `Data posyandu warna ${warna} berhasil diambil`,
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal mengambil data posyandu berdasarkan warna",
      error: error.message,
    });
  }
});

// GET semua bayi balita
app.get("/bayi-balita", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM BAYI_BALITA");

    res.json({
      message: "Data bayi balita berhasil diambil",
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal mengambil data bayi balita",
      error: error.message,
    });
  }
});

// GET riwayat vaksin dengan JOIN
app.get("/riwayat-vaksin", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        bb.nik_bayi,
        bb.nama_bayi,
        v.kode_vaksin,
        v.nama_vaksin,
        pv.tgl_vaksin,
        pv.dosis_ke,
        pv.efek_smpng
      FROM PEMBERIAN_VAKSIN pv
      JOIN BAYI_BALITA bb ON pv.nik_bayi = bb.nik_bayi
      JOIN VAKSIN v ON pv.kode_vaksin = v.kode_vaksin
      ORDER BY pv.tgl_vaksin DESC
    `);

    res.json({
      message: "Data riwayat vaksin berhasil diambil",
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal mengambil data riwayat vaksin",
      error: error.message,
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});