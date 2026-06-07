import { useState, useEffect } from 'react';
import { getAllBayiBalita } from '../services/api';
import { LoadingState, ErrorState, EmptyState } from '../components/StateDisplays';

function BayiBalitaList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAllBayiBalita();
      setData(res.data || []);
    } catch (err) {
      setError(err.message || 'Gagal mengambil data bayi balita');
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

  const formatValue = (col, value) => {
    if (value === null || value === undefined) return '-';
    
    const colLower = col.toLowerCase();
    if (colLower.includes('tgl') || colLower.includes('tanggal') || colLower.includes('lahir')) {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        });
      }
    }
    
    if (colLower.includes('jk') || colLower.includes('jenis_kelamin') || colLower.includes('gender')) {
      const v = String(value).toUpperCase();
      return (
        <span className={`cell-badge ${v === 'L' ? 'cell-badge--sky' : 'cell-badge--coral'}`}>
          {v === 'L' ? '👦 Laki-laki' : '👧 Perempuan'}
        </span>
      );
    }

    if (colLower.includes('berat') || colLower.includes('bb')) {
      return `${value} kg`;
    }

    if (colLower.includes('tinggi') || colLower.includes('tb')) {
      return `${value} cm`;
    }

    return String(value);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header__breadcrumb">
          <span>Home</span>
          <span className="page-header__breadcrumb-sep">/</span>
          <span style={{ color: 'var(--coral)' }}>Bayi & Balita</span>
        </div>
        <div className="page-header__title-row">
          <h1 className="page-header__title">
            <span className="page-header__title-icon" style={{ background: 'linear-gradient(135deg, var(--coral), var(--coral-dark))' }}>
              👶
            </span>
            Data Bayi & Balita
          </h1>
        </div>
        <p className="page-header__description">
          Daftar lengkap bayi dan balita yang terdaftar di posyandu.
        </p>
      </div>

      {/* Data Table */}
      <div className="data-table-wrapper">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar__count">
            👶 Total Data
            <span className="data-table-toolbar__badge" style={{ background: 'linear-gradient(135deg, var(--coral), var(--coral-dark))' }}>
              {filteredData.length}
            </span>
          </div>
          <div className="filter-bar">
            <input
              className="filter-input"
              type="text"
              placeholder="🔍 Cari nama bayi..."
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
          <EmptyState icon="👶" message="Tidak ada data bayi & balita ditemukan" />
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
                        {col.toLowerCase().includes('nama') ? (
                          <span style={{ fontWeight: 600 }}>{item[col]}</span>
                        ) : col.toLowerCase().includes('nik') ? (
                          <span style={{ fontFamily: 'monospace', fontSize: '13px', color: 'var(--text-secondary)' }}>
                            {item[col]}
                          </span>
                        ) : (
                          formatValue(col, item[col])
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

export default BayiBalitaList;
