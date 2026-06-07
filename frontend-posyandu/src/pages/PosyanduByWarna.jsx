import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPosyanduByWarna } from '../services/api';
import { LoadingState, ErrorState, EmptyState } from '../components/StateDisplays';

const WARNA_OPTIONS = ['Merah', 'Kuning', 'Hijau', 'Biru', 'Ungu', 'Orange', 'Pink'];

function PosyanduByWarna() {
  const { warna } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getPosyanduByWarna(warna);
      setData(res.data || []);
    } catch (err) {
      setError(err.message || 'Gagal mengambil data posyandu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [warna]);

  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header__breadcrumb">
          <span>Home</span>
          <span className="page-header__breadcrumb-sep">/</span>
          <Link to="/posyandu" style={{ color: 'var(--primary)' }}>Data Posyandu</Link>
          <span className="page-header__breadcrumb-sep">/</span>
          <span style={{ color: 'var(--coral)', fontWeight: 600 }}>Warna: {warna}</span>
        </div>
        <div className="page-header__title-row">
          <h1 className="page-header__title">
            <span className="page-header__title-icon">🎨</span>
            Posyandu — {warna.charAt(0).toUpperCase() + warna.slice(1)}
          </h1>
        </div>
        <p className="page-header__description">
          Menampilkan posyandu yang difilter berdasarkan warna <strong>{warna}</strong>.
        </p>
      </div>

      {/* Warna Chips */}
      <div style={{ marginBottom: '24px' }}>
        <div className="warna-chips">
          {WARNA_OPTIONS.map((w) => (
            <span
              key={w}
              className={`warna-chip ${w.toLowerCase() === warna.toLowerCase() ? 'warna-chip--active' : ''}`}
              onClick={() => navigate(`/posyandu/warna/${w.toLowerCase()}`)}
            >
              {w}
            </span>
          ))}
        </div>
      </div>

      {/* Back Button */}
      <div style={{ marginBottom: '20px' }}>
        <Link
          to="/posyandu"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            background: 'var(--surface-card)',
            border: '2px solid var(--border-color)',
            borderRadius: 'var(--radius-pill)',
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            transition: 'all 0.3s ease',
          }}
        >
          ← Kembali ke Semua Posyandu
        </Link>
      </div>

      {/* Data Table */}
      <div className="data-table-wrapper">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar__count">
            🎨 Posyandu Warna <strong style={{ color: 'var(--primary)' }}>{warna}</strong>
            <span className="data-table-toolbar__badge">{data.length}</span>
          </div>
        </div>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchData} />
        ) : data.length === 0 ? (
          <EmptyState
            icon="🎨"
            message={`Tidak ada posyandu dengan warna "${warna}"`}
          />
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  {columns.map((col) => (
                    <th key={col}>{col.replace(/_/g, ' ').toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((item, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600, color: 'var(--text-muted)' }}>{i + 1}</td>
                    {columns.map((col) => (
                      <td key={col}>
                        {col.toLowerCase().includes('warna') ? (
                          <span className="cell-badge cell-badge--teal">{item[col]}</span>
                        ) : (
                          item[col] ?? '-'
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default PosyanduByWarna;
