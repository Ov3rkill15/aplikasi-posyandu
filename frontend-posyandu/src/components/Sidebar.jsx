import { NavLink, useLocation } from 'react-router-dom';

const navItems = [
  {
    label: 'MENU UTAMA',
    items: [
      { path: '/', icon: '📊', text: 'Dashboard' },
      { path: '/posyandu', icon: '🏥', text: 'Data Posyandu' },
      { path: '/bayi-balita', icon: '👶', text: 'Bayi & Balita' },
      { path: '/riwayat-vaksin', icon: '💉', text: 'Riwayat Vaksin' },
    ],
  },
];

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? 'sidebar-overlay--visible' : ''}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        {/* Brand */}
        <div className="sidebar__header">
          <div className="sidebar__brand">
            <div className="sidebar__logo">🏥</div>
            <div>
              <div className="sidebar__title">Posyandu</div>
              <div className="sidebar__subtitle">Sistem Informasi</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar__nav">
          {navItems.map((section, si) => (
            <div key={si}>
              <div className="sidebar__section-label">{section.label}</div>
              {section.items.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
                    onClick={onClose}
                  >
                    <span className="sidebar__link-icon">{item.icon}</span>
                    <span className="sidebar__link-text">{item.text}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar__footer">
          <div className="sidebar__status">
            <span className="sidebar__status-dot" />
            <span className="sidebar__status-text">
              Backend <strong>Connected</strong>
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
