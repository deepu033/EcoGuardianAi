import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/',          label: 'Home'           },
  { to: '/dashboard', label: 'Dashboard'      },
  { to: '/map',       label: 'Map Monitoring' },
  { to: '/vehicles',  label: 'Vehicles'       },
  { to: '/alerts',    label: 'Alerts'         },
  { to: '/about',     label: 'About'          },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          {/* Brand */}
          <Link to="/" className="navbar-brand" onClick={() => setMobileOpen(false)}>
            <div className="navbar-logo">🌿</div>
            <div>
              <div className="navbar-title">EcoGuardian AI</div>
              <div className="navbar-subtitle">Smart City System</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="navbar-links">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className="navbar-actions">
            <div className="status-pill">
              <div className="status-dot" />
              System Live
            </div>

            <button className="notif-btn" title="Notifications">
              🔔
              <span className="notif-badge">3</span>
            </button>

            {/* Hamburger */}
            <button
              className="hamburger"
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => isActive ? 'active' : ''}
            onClick={() => setMobileOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </>
  )
}
