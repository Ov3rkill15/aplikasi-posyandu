import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllPosyandu } from '../services/api';
import { LoadingState, ErrorState, EmptyState } from '../components/StateDisplays';

const WARNA_OPTIONS = ['Merah', 'Kuning', 'Hijau', 'Biru', 'Ungu', 'Orange', 'Pink'];

function PosyanduList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAllPosyandu();
      setData(res.data || []);
    } catch (err) {
      setError(err.message || 'Gagal mengambil data posyandu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredData = data.filter((item) =>
    Object.values(item).some((val) =>
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );

  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header__breadcrumb">
          <span>Home</span>
          <span className="page-header__breadcrumb-sep">/</span>
          <span style={{ color: 'var(--primary)' }}>Data Posyandu</span>
        </div>
        <div className="page-header__title-row">
          <h1 className="page-header__title">
            <span className="page-header__title-icon">🏥</span>
            Data Posyandu
          </h1>
        </div>
        <p className="page-header__description">
          Daftar lengkap unit posyandu yang terdaftar dalam sistem.
        </p>
      </div>

      {/* Filter by Warna */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
          🎨 Filter berdasarkan warna:
        </div>
        <div className="warna-chips">
          {WARNA_OPTIONS.map((warna) => (
            <span
              key={warna}
              className="warna-chip"
              onClick={() => navigate(`/posyandu/warna/${warna.toLowerCase()}`)}
            >
              {warna}
            </span>
          ))}
        </div>
      </div>

      {/* Data Table */}
      <div className="data-table-wrapper">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar__count">
            📋 Total Data
            <span className="data-table-toolbar__badge">{filteredData.length}</span>
          </div>
          <div className="filter-bar">
            <input
              className="filter-input"
              type="text"
              placeholder="🔍 Cari posyandu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchData} />
        ) : filteredData.length === 0 ? (
          <EmptyState icon="🏥" message="Tidak ada data posyandu ditemukan" />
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
                {filteredData.map((item, i) => (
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

export default PosyanduList;
