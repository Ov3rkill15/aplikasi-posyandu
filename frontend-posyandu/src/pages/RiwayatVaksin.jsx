import { useState, useEffect } from 'react';
import { getRiwayatVaksin } from '../services/api';
import { LoadingState, ErrorState, EmptyState } from '../components/StateDisplays';

function RiwayatVaksin() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getRiwayatVaksin();
      setData(res.data || []);
    } catch (err) {
      setError(err.message || 'Gagal mengambil riwayat vaksin');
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

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header__breadcrumb">
          <span>Home</span>
          <span className="page-header__breadcrumb-sep">/</span>
          <span style={{ color: 'var(--accent-dark)' }}>Riwayat Vaksin</span>
        </div>
        <div className="page-header__title-row">
          <h1 className="page-header__title">
            <span className="page-header__title-icon" style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))' }}>
              💉
            </span>
            Riwayat Vaksinasi
          </h1>
        </div>
        <p className="page-header__description">
          Catatan lengkap pemberian vaksin kepada bayi dan balita dari semua posyandu.
        </p>
      </div>

      {/* Data Table */}
      <div className="data-table-wrapper">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar__count">
            💉 Total Catatan
            <span className="data-table-toolbar__badge" style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))', color: '#2C3E50' }}>
              {filteredData.length}
            </span>
          </div>
          <div className="filter-bar">
            <input
              className="filter-input"
              type="text"
              placeholder="🔍 Cari vaksin atau nama bayi..."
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
          <EmptyState icon="💉" message="Tidak ada riwayat vaksin ditemukan" />
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>NIK Bayi</th>
                  <th>Nama Bayi</th>
                  <th>Kode Vaksin</th>
                  <th>Nama Vaksin</th>
                  <th>Tanggal</th>
                  <th>Dosis Ke</th>
                  <th>Efek Samping</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((v, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600, color: 'var(--text-muted)' }}>{i + 1}</td>
                    <td>
                      <span style={{ fontFamily: 'monospace', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        {v.nik_bayi}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{v.nama_bayi}</td>
                    <td>
                      <span className="cell-badge cell-badge--teal">{v.kode_vaksin}</span>
                    </td>
                    <td>
                      <span className="cell-badge cell-badge--sky">{v.nama_vaksin}</span>
                    </td>
                    <td>
                      {new Date(v.tgl_vaksin).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </td>
                    <td>
                      <span className="cell-badge cell-badge--gold">Dosis {v.dosis_ke}</span>
                    </td>
                    <td>
                      {v.efek_smpng ? (
                        <span className="cell-badge cell-badge--coral">{v.efek_smpng}</span>
                      ) : (
                        <span className="cell-badge cell-badge--success">Tidak ada</span>
                      )}
                    </td>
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

export default RiwayatVaksin;
