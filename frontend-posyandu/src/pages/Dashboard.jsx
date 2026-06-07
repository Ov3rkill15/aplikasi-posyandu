import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Bar, Doughnut, Pie, Line } from 'react-chartjs-2';
import { getAllPosyandu, getAllBayiBalita, getRiwayatVaksin, checkDatabase } from '../services/api';
import { LoadingState, ErrorState } from '../components/StateDisplays';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Palette from DESIGN.md
const CHART_COLORS = [
  '#2BA8A2', '#EF6C4A', '#FFD23F', '#5DADE2', '#A855A8',
  '#27AE60', '#E05C5C', '#6A5ACD', '#E07A2F', '#D45E8A',
];
const CHART_COLORS_SOFT = [
  'rgba(43,168,162,0.18)', 'rgba(239,108,74,0.18)', 'rgba(255,210,63,0.18)',
  'rgba(93,173,226,0.18)', 'rgba(168,85,168,0.18)', 'rgba(39,174,96,0.18)',
  'rgba(224,92,92,0.18)', 'rgba(106,90,205,0.18)', 'rgba(224,122,47,0.18)',
  'rgba(212,94,138,0.18)',
];

// Global Chart.js defaults
ChartJS.defaults.font.family = "'Inter', sans-serif";
ChartJS.defaults.color = '#5a6a7a';
ChartJS.defaults.plugins.legend.labels.usePointStyle = true;
ChartJS.defaults.plugins.legend.labels.padding = 16;

function Dashboard() {
  const [stats, setStats] = useState({ posyandu: 0, bayiBalita: 0, riwayatVaksin: 0, dbStatus: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [posyanduData, setPosyanduData] = useState([]);
  const [bayiData, setBayiData] = useState([]);
  const [vaksinData, setVaksinData] = useState([]);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [posyanduRes, bayiRes, vaksinRes, dbRes] = await Promise.allSettled([
        getAllPosyandu(),
        getAllBayiBalita(),
        getRiwayatVaksin(),
        checkDatabase(),
      ]);

      const pData = posyanduRes.status === 'fulfilled' ? posyanduRes.value.data : [];
      const bData = bayiRes.status === 'fulfilled' ? bayiRes.value.data : [];
      const vData = vaksinRes.status === 'fulfilled' ? vaksinRes.value.data : [];

      setPosyanduData(pData);
      setBayiData(bData);
      setVaksinData(vData);

      setStats({
        posyandu: pData.length,
        bayiBalita: bData.length,
        riwayatVaksin: vData.length,
        dbStatus: dbRes.status === 'fulfilled' ? dbRes.value : null,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) return <LoadingState message="Memuat dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={fetchDashboardData} />;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 17) return 'Selamat Siang';
    return 'Selamat Malam';
  };

  // ─── Chart Data Builders ───

  // 1. Posyandu by Warna (Doughnut)
  const warnaCount = {};
  posyanduData.forEach((p) => {
    const w = p.warna || p.Warna || 'Lainnya';
    warnaCount[w] = (warnaCount[w] || 0) + 1;
  });
  const warnaLabels = Object.keys(warnaCount);
  const warnaValues = Object.values(warnaCount);

  const doughnutData = {
    labels: warnaLabels,
    datasets: [{
      data: warnaValues,
      backgroundColor: CHART_COLORS.slice(0, warnaLabels.length),
      borderColor: '#ffffff',
      borderWidth: 3,
      hoverBorderWidth: 0,
      hoverOffset: 8,
    }],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 14, font: { size: 12, weight: '600' } },
      },
      tooltip: {
        backgroundColor: 'rgba(26,35,50,0.92)',
        titleFont: { weight: '700' },
        padding: 12,
        cornerRadius: 12,
        displayColors: true,
        boxPadding: 6,
      },
    },
    animation: {
      animateRotate: true,
      duration: 1200,
    },
  };

  // 2. Vaksin per Jenis — grouped by base type (Vertical Bar)
  const vaksinGrouped = {};
  vaksinData.forEach((v) => {
    const name = v.nama_vaksin || 'Unknown';
    // Extract base vaccine name: remove trailing numbers/digits, trim
    const baseName = name.replace(/\s*\d+\s*$/, '').trim() || name;
    vaksinGrouped[baseName] = (vaksinGrouped[baseName] || 0) + 1;
  });
  // Sort by count descending, take top 8
  const vaksinSorted = Object.entries(vaksinGrouped)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const vaksinLabels = vaksinSorted.map(([k]) => k);
  const vaksinValues = vaksinSorted.map(([, v]) => v);

  const barData = {
    labels: vaksinLabels,
    datasets: [{
      label: 'Jumlah Pemberian',
      data: vaksinValues,
      backgroundColor: vaksinLabels.map((_, i) => {
        const gradients = [
          'rgba(43,168,162,0.85)', 'rgba(239,108,74,0.85)', 'rgba(255,210,63,0.85)',
          'rgba(93,173,226,0.85)', 'rgba(168,85,168,0.85)', 'rgba(39,174,96,0.85)',
          'rgba(106,90,205,0.85)', 'rgba(212,94,138,0.85)',
        ];
        return gradients[i % gradients.length];
      }),
      borderColor: vaksinLabels.map((_, i) => CHART_COLORS[i % CHART_COLORS.length]),
      borderWidth: 2,
      borderRadius: 10,
      borderSkipped: false,
      barPercentage: 0.6,
      categoryPercentage: 0.75,
    }],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(26,35,50,0.92)',
        titleFont: { weight: '700' },
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          label: (ctx) => `  ${ctx.parsed.y} pemberian`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 12, weight: '600' }, color: '#1a2332', maxRotation: 30 },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
        ticks: { font: { size: 11, weight: '500' }, stepSize: 1 },
      },
    },
    animation: { duration: 1000, easing: 'easeOutQuart' },
  };

  // 3. Gender Distribution (Pie)
  const genderCount = { L: 0, P: 0 };
  bayiData.forEach((b) => {
    const jk = (b.jk || b.jenis_kelamin || b.gender || '').toString().toUpperCase();
    if (jk === 'L') genderCount.L++;
    else if (jk === 'P') genderCount.P++;
  });

  const pieData = {
    labels: ['👦 Laki-laki', '👧 Perempuan'],
    datasets: [{
      data: [genderCount.L, genderCount.P],
      backgroundColor: ['#5DADE2', '#EF6C4A'],
      borderColor: '#ffffff',
      borderWidth: 3,
      hoverOffset: 8,
    }],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 14, font: { size: 13, weight: '600' } },
      },
      tooltip: {
        backgroundColor: 'rgba(26,35,50,0.92)',
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          label: (ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const pct = total > 0 ? ((ctx.parsed / total) * 100).toFixed(1) : 0;
            return `  ${ctx.parsed} anak (${pct}%)`;
          },
        },
      },
    },
    animation: { animateRotate: true, duration: 1000 },
  };

  // 4. Vaksinasi Timeline (Area Line)
  const monthlyVaksin = {};
  vaksinData.forEach((v) => {
    if (!v.tgl_vaksin) return;
    const d = new Date(v.tgl_vaksin);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    monthlyVaksin[key] = (monthlyVaksin[key] || 0) + 1;
  });
  const sortedMonths = Object.keys(monthlyVaksin).sort();
  const monthLabels = sortedMonths.map((m) => {
    const [y, mo] = m.split('-');
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${monthNames[parseInt(mo) - 1]} ${y}`;
  });
  const monthValues = sortedMonths.map((m) => monthlyVaksin[m]);

  const lineData = {
    labels: monthLabels,
    datasets: [{
      label: 'Vaksinasi per Bulan',
      data: monthValues,
      borderColor: '#2BA8A2',
      backgroundColor: 'rgba(43,168,162,0.12)',
      pointBackgroundColor: '#2BA8A2',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 8,
      borderWidth: 3,
      fill: true,
      tension: 0.4,
    }],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(26,35,50,0.92)',
        titleFont: { weight: '700' },
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          label: (ctx) => `  ${ctx.parsed.y} vaksinasi`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 11, weight: '500' }, maxRotation: 45 },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
        ticks: { font: { size: 11, weight: '500' }, stepSize: 1 },
      },
    },
    interaction: { intersect: false, mode: 'index' },
    animation: { duration: 1200, easing: 'easeOutQuart' },
  };

  // 5. Dosis Distribution (Vertical Bar)
  const dosisCount = {};
  vaksinData.forEach((v) => {
    const dosis = `Dosis ${v.dosis_ke}`;
    dosisCount[dosis] = (dosisCount[dosis] || 0) + 1;
  });
  const dosisLabels = Object.keys(dosisCount).sort();
  const dosisValues = dosisLabels.map((d) => dosisCount[d]);

  const dosisBarData = {
    labels: dosisLabels,
    datasets: [{
      label: 'Jumlah',
      data: dosisValues,
      backgroundColor: dosisLabels.map((_, i) => {
        const colors = ['#FFD23F', '#EF6C4A', '#2BA8A2', '#5DADE2', '#A855A8', '#27AE60'];
        return colors[i % colors.length];
      }),
      borderRadius: 10,
      borderSkipped: false,
      barPercentage: 0.55,
    }],
  };

  const dosisBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(26,35,50,0.92)',
        padding: 12,
        cornerRadius: 12,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 12, weight: '600' }, color: '#1a2332' },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
        ticks: { font: { size: 11 }, stepSize: 1 },
      },
    },
    animation: { duration: 1000, easing: 'easeOutBounce' },
  };

  // Efek Samping stats
  const efekCount = { ada: 0, tidak: 0 };
  vaksinData.forEach((v) => {
    if (v.efek_smpng && v.efek_smpng.trim() !== '' && v.efek_smpng.toLowerCase() !== 'tidak ada') {
      efekCount.ada++;
    } else {
      efekCount.tidak++;
    }
  });

  const efekData = {
    labels: ['✅ Tanpa Efek', '⚠️ Ada Efek'],
    datasets: [{
      data: [efekCount.tidak, efekCount.ada],
      backgroundColor: ['#27AE60', '#EF6C4A'],
      borderColor: '#ffffff',
      borderWidth: 3,
      hoverOffset: 6,
    }],
  };

  const efekOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '55%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 14, font: { size: 12, weight: '600' } },
      },
      tooltip: {
        backgroundColor: 'rgba(26,35,50,0.92)',
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          label: (ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const pct = total > 0 ? ((ctx.parsed / total) * 100).toFixed(1) : 0;
            return `  ${ctx.parsed} (${pct}%)`;
          },
        },
      },
    },
    animation: { duration: 1000 },
  };

  return (
    <div>
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div className="welcome-banner__content">
          <div className="welcome-banner__greeting">👋 {getGreeting()}</div>
          <h1 className="welcome-banner__title">Sistem Informasi Posyandu</h1>
          <p className="welcome-banner__subtitle">
            Kelola data posyandu, bayi & balita, dan riwayat vaksinasi secara efisien
            dalam satu platform terintegrasi.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card stat-card--teal">
          <div className="stat-card__header">
            <div className="stat-card__icon">🏥</div>
            <span className="stat-card__label">Total Posyandu</span>
          </div>
          <div className="stat-card__value">{stats.posyandu}</div>
          <div className="stat-card__sub">Unit terdaftar</div>
        </div>

        <div className="stat-card stat-card--coral">
          <div className="stat-card__header">
            <div className="stat-card__icon">👶</div>
            <span className="stat-card__label">Bayi & Balita</span>
          </div>
          <div className="stat-card__value">{stats.bayiBalita}</div>
          <div className="stat-card__sub">Anak terdaftar</div>
        </div>

        <div className="stat-card stat-card--gold">
          <div className="stat-card__header">
            <div className="stat-card__icon">💉</div>
            <span className="stat-card__label">Riwayat Vaksin</span>
          </div>
          <div className="stat-card__value">{stats.riwayatVaksin}</div>
          <div className="stat-card__sub">Catatan vaksinasi</div>
        </div>

        <div className="stat-card stat-card--sky">
          <div className="stat-card__header">
            <div className="stat-card__icon">🗄️</div>
            <span className="stat-card__label">Database</span>
          </div>
          <div className="stat-card__value" style={{ fontSize: '18px', marginTop: '4px' }}>
            {stats.dbStatus ? '✅ Aktif' : '❌ Error'}
          </div>
          <div className="stat-card__sub">
            {stats.dbStatus?.data?.database_aktif || 'Tidak terhubung'}
          </div>
        </div>
      </div>

      {/* Charts Row 1 — Doughnut + Horizontal Bar */}
      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-card__header">
            <div className="chart-card__header-icon chart-card__header-icon--teal">🎨</div>
            <div>
              <h3 className="chart-card__title">Distribusi Posyandu per Warna</h3>
              <p className="chart-card__subtitle">Komposisi berdasarkan kategori warna</p>
            </div>
          </div>
          <div className="chart-card__body chart-card__body--doughnut">
            {warnaLabels.length > 0 ? (
              <Doughnut data={doughnutData} options={doughnutOptions} />
            ) : (
              <div className="chart-card__empty">Tidak ada data warna</div>
            )}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-card__header">
            <div className="chart-card__header-icon chart-card__header-icon--gold">💉</div>
            <div>
              <h3 className="chart-card__title">Pemberian per Jenis Vaksin</h3>
              <p className="chart-card__subtitle">Jumlah pemberian masing-masing vaksin</p>
            </div>
          </div>
          <div className="chart-card__body chart-card__body--bar">
            {vaksinLabels.length > 0 ? (
              <Bar data={barData} options={barOptions} />
            ) : (
              <div className="chart-card__empty">Tidak ada data vaksin</div>
            )}
          </div>
        </div>
      </div>

      {/* Charts Row 2 — Timeline (Full Width) */}
      <div className="chart-card chart-card--wide">
        <div className="chart-card__header">
          <div className="chart-card__header-icon chart-card__header-icon--teal">📈</div>
          <div>
            <h3 className="chart-card__title">Tren Vaksinasi per Bulan</h3>
            <p className="chart-card__subtitle">Grafik pemberian vaksin dari waktu ke waktu</p>
          </div>
        </div>
        <div className="chart-card__body chart-card__body--line">
          {monthLabels.length > 0 ? (
            <Line data={lineData} options={lineOptions} />
          ) : (
            <div className="chart-card__empty">Tidak ada data timeline</div>
          )}
        </div>
      </div>

      {/* Charts Row 3 — Pie + Dosis Bar + Efek Samping */}
      <div className="charts-row charts-row--triple">
        <div className="chart-card">
          <div className="chart-card__header">
            <div className="chart-card__header-icon chart-card__header-icon--coral">👶</div>
            <div>
              <h3 className="chart-card__title">Gender Bayi/Balita</h3>
              <p className="chart-card__subtitle">Distribusi jenis kelamin</p>
            </div>
          </div>
          <div className="chart-card__body chart-card__body--pie">
            {(genderCount.L > 0 || genderCount.P > 0) ? (
              <Pie data={pieData} options={pieOptions} />
            ) : (
              <div className="chart-card__empty">Tidak ada data gender</div>
            )}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-card__header">
            <div className="chart-card__header-icon chart-card__header-icon--gold">🔢</div>
            <div>
              <h3 className="chart-card__title">Distribusi Dosis</h3>
              <p className="chart-card__subtitle">Jumlah pemberian per dosis ke-</p>
            </div>
          </div>
          <div className="chart-card__body chart-card__body--bar">
            {dosisLabels.length > 0 ? (
              <Bar data={dosisBarData} options={dosisBarOptions} />
            ) : (
              <div className="chart-card__empty">Tidak ada data dosis</div>
            )}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-card__header">
            <div className="chart-card__header-icon chart-card__header-icon--coral">🩺</div>
            <div>
              <h3 className="chart-card__title">Efek Samping</h3>
              <p className="chart-card__subtitle">Proporsi efek samping vaksin</p>
            </div>
          </div>
          <div className="chart-card__body chart-card__body--doughnut">
            {vaksinData.length > 0 ? (
              <Doughnut data={efekData} options={efekOptions} />
            ) : (
              <div className="chart-card__empty">Tidak ada data efek samping</div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="quick-links">
        <Link to="/posyandu" className="quick-link">
          <div className="quick-link__icon" style={{ background: 'var(--primary-bg)' }}>🏥</div>
          <div>
            <div className="quick-link__text">Lihat Data Posyandu</div>
            <div className="quick-link__sub">Kelola unit posyandu</div>
          </div>
        </Link>
        <Link to="/bayi-balita" className="quick-link">
          <div className="quick-link__icon" style={{ background: 'rgba(239,108,74,0.1)' }}>👶</div>
          <div>
            <div className="quick-link__text">Data Bayi & Balita</div>
            <div className="quick-link__sub">Lihat daftar anak</div>
          </div>
        </Link>
        <Link to="/riwayat-vaksin" className="quick-link">
          <div className="quick-link__icon" style={{ background: 'rgba(255,210,63,0.12)' }}>💉</div>
          <div>
            <div className="quick-link__text">Riwayat Vaksinasi</div>
            <div className="quick-link__sub">Catatan vaksin lengkap</div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
