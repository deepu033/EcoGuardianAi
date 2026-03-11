import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:4 }}>
              <div className="navbar-logo" style={{ width:32, height:32, fontSize:16 }}>🌿</div>
              <span style={{ fontFamily:'var(--font-display)', fontSize:13, fontWeight:700, color:'var(--green-400)' }}>
                EcoGuardian AI
              </span>
            </div>
            <p>
              AI-powered smart city environmental monitoring system — controlling dust
              pollution, smart tree watering, and pothole detection using sensor-equipped
              municipal vehicles.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/map">Map Monitoring</Link></li>
              <li><Link to="/vehicles">Vehicles</Link></li>
              <li><Link to="/alerts">Alerts</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </div>

          {/* System */}
          <div className="footer-col">
            <h4>System</h4>
            <ul>
              <li><a href="#">API Docs</a></li>
              <li><a href="#">Sensor Network</a></li>
              <li><a href="#">Data Export</a></li>
              <li><a href="#">Configuration</a></li>
            </ul>
          </div>

          {/* Info */}
          <div className="footer-col">
            <h4>Info</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Built for Smart Cities</p>
          <div className="footer-tags">
            {['Smart City', 'Open Data'].map(t => (
              <span key={t} className="footer-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
