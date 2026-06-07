import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import PosyanduList from './pages/PosyanduList';
import PosyanduByWarna from './pages/PosyanduByWarna';
import BayiBalitaList from './pages/BayiBalitaList';
import RiwayatVaksin from './pages/RiwayatVaksin';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="layout">
        {/* Mobile Header */}
        <div className="mobile-header">
          <button
            className="mobile-header__btn"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>
          <span className="mobile-header__title">🏥 Posyandu</span>
          <div style={{ width: 40 }} />
        </div>

        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="layout__content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/posyandu" element={<PosyanduList />} />
            <Route path="/posyandu/warna/:warna" element={<PosyanduByWarna />} />
            <Route path="/bayi-balita" element={<BayiBalitaList />} />
            <Route path="/riwayat-vaksin" element={<RiwayatVaksin />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
