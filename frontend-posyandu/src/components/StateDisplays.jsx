function LoadingState({ message = 'Memuat data...' }) {
  return (
    <div className="loading-container">
      <div className="loading-spinner" />
      <span className="loading-text">{message}</span>
    </div>
  );
}

function ErrorState({ message = 'Terjadi kesalahan', onRetry }) {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <h3 className="error-title">Oops!</h3>
      <p className="error-message">{message}</p>
      {onRetry && (
        <button className="error-retry" onClick={onRetry}>
          Coba Lagi
        </button>
      )}
    </div>
  );
}

function EmptyState({ icon = '📭', message = 'Tidak ada data' }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">{icon}</span>
      <span className="empty-state__text">{message}</span>
    </div>
  );
}

export { LoadingState, ErrorState, EmptyState };
