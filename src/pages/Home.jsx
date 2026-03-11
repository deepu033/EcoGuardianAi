import { Link } from 'react-router-dom'

const FEATURES = [
  {
    icon: '🌫️',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.12)',
    title: 'Pollution Monitoring',
    desc: 'Real-time PM2.5 and PM10 dust particle monitoring using calibrated air quality sensors mounted on each vehicle.',
  },
  {
    icon: '💧',
    color: '#22d3ee',
    bg: 'rgba(34,211,238,0.12)',
    title: 'Smart Water Sprinkling',
    desc: 'AI detects trees and high-pollution zones, automatically activating water sprinklers to suppress dust.',
  },
  {
    icon: '🕳️',
    color: '#f87171',
    bg: 'rgba(248,113,113,0.12)',
    title: 'Pothole Detection',
    desc: 'Computer vision cameras scan roads in real time, flagging potholes for immediate maintenance crew dispatch.',
  },
  {
    icon: '📡',
    color: '#a78bfa',
    bg: 'rgba(167,139,250,0.12)',
    title: 'Real-Time Monitoring',
    desc: 'All vehicle data streams live to the city dashboard — location, sensor readings, system health, and alerts.',
  },
]

const WORKFLOW = [
  { n:'01', title:'Sensor Capture', desc:'Vehicles capture PM2.5, PM10, pothole and tree data continuously.' },
  { n:'02', title:'AI Processing', desc:'On-board AI analyzes data in real time to detect patterns and anomalies.' },
  { n:'03', title:'Smart Action', desc:'Sprinklers activate automatically in pollution hotspots and tree zones.' },
  { n:'04', title:'City Dashboard', desc:'Data streams to the central EcoGuardian dashboard for city authorities.' },
  { n:'05', title:'Alerts Sent', desc:'Automated SMS/email alerts dispatched for critical pollution or potholes.' },
]

const BENEFITS = [
  { title: '40% Dust Reduction', desc: 'Targeted water sprinkling achieves significant PM2.5 level reduction in treated zones within 20 minutes.' },
  { title: 'Water Efficiency',   desc: 'AI-controlled sprinkling uses 60% less water than manual schedules by spraying only when and where needed.' },
  { title: 'Faster Road Repairs',desc: 'Automated pothole detection reduces reporting lag from weeks to minutes, accelerating city road repairs.' },
  { title: 'Carbon Footprint',   desc: 'Optimised vehicle routing and reduced unnecessary water pumping lowers fuel and energy consumption.' },
]

export default function Home() {
  return (
    <div>
      {/* ── Hero ──────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid-bg" />
        <div className="container">
          <div className="hero-content animate-in">
            <div className="hero-eyebrow">
              <span>🌿</span> Smart City · AI-Powered · Environmental Monitoring
            </div>

            <h1 className="hero-title">
              EcoGuardian AI<br />
              Smart Urban<br />
              Environmental<br />
              Monitoring
            </h1>

            <p className="hero-subtitle">
              AI-powered system for dust pollution control, smart tree watering, and
              pothole detection — mounted on municipal sprinkler vehicles across the city.
            </p>

            <div className="hero-ctas">
              <Link to="/dashboard" className="btn-primary">
                📊 Open Dashboard
              </Link>
              <Link to="/map" className="btn-secondary">
                🗺️ View Live Map
              </Link>
            </div>

            <div className="hero-stats">
              {[
                { v:'8',    l: 'Active Vehicles'      },
                { v:'82',   l: 'PM2.5 µg/m³ (avg)'   },
                { v:'3',    l: 'Active Alerts'         },
                { v:'99.2%',l: 'System Uptime'         },
              ].map(s => (
                <div key={s.l} className="hero-stat">
                  <span className="hero-stat-value">{s.v}</span>
                  <span className="hero-stat-label">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────── */}
      <section className="section" style={{ background:'var(--bg-secondary)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">⚡ Core Features</div>
            <h2 className="section-title">Everything Your City Needs</h2>
            <p className="section-desc">
              A unified AI platform designed to monitor, detect, and act on environmental
              and infrastructure challenges — autonomously and in real time.
            </p>
          </div>

          <div className="features-grid stagger">
            {FEATURES.map(f => (
              <div key={f.title} className="feature-card animate-in">
                <div className="feature-icon" style={{ background: f.bg, border:`1px solid ${f.color}30` }}>
                  <span style={{ fontSize:24 }}>{f.icon}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Workflow ──────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">🔄 How It Works</div>
            <h2 className="section-title">System Workflow</h2>
            <p className="section-desc">
              From raw sensor data to city-level action — the EcoGuardian pipeline
              runs end-to-end in seconds.
            </p>
          </div>

          <div className="workflow-grid stagger">
            {WORKFLOW.map(s => (
              <div key={s.n} className="workflow-step animate-in">
                <div className="step-number">{s.n}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits ──────────────────────────────── */}
      <section className="section" style={{ background:'var(--bg-secondary)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">🏆 Impact</div>
            <h2 className="section-title">Real Results for Smart Cities</h2>
          </div>

          <div className="benefits-grid">
            <div className="benefit-list stagger">
              {BENEFITS.map(b => (
                <div key={b.title} className="benefit-item animate-in">
                  <div className="benefit-dot" />
                  <div>
                    <h4>{b.title}</h4>
                    <p>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="benefits-visual animate-in">
              <div className="big-number">40%</div>
              <p style={{ fontSize:16, fontWeight:600, color:'var(--text-primary)', margin:'12px 0 6px' }}>
                Reduction in City Dust Pollution
              </p>
              <p style={{ fontSize:13, color:'var(--text-secondary)', lineHeight:1.6 }}>
                Measured across 4 city zones over 30-day pilot deployment of 8 EcoGuardian vehicles.
              </p>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginTop:24 }}>
                {[
                  { v:'60%', l:'Water Saved'       },
                  { v:'4x',  l:'Faster Pothole Fix' },
                  { v:'24/7',l:'Live Monitoring'    },
                  { v:'8',   l:'Vehicles Deployed'  },
                ].map(s => (
                  <div key={s.l} style={{ background:'var(--bg-secondary)', border:'1px solid var(--border)', borderRadius:8, padding:'12px', textAlign:'center' }}>
                    <div style={{ fontFamily:'var(--font-display)', fontSize:20, fontWeight:900, color:'var(--green-400)' }}>{s.v}</div>
                    <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:2 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Band ──────────────────────────────── */}
      <section style={{ padding:'60px 0', textAlign:'center', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:28, fontWeight:900, color:'var(--text-primary)', marginBottom:12 }}>
            Ready to explore the data?
          </h2>
          <p style={{ color:'var(--text-secondary)', fontSize:15, marginBottom:28, maxWidth:440, margin:'0 auto 28px' }}>
            Open the live dashboard to see real-time pollution levels, vehicle positions, and system alerts.
          </p>
          <Link to="/dashboard" className="btn-primary" style={{ fontSize:15, padding:'14px 36px' }}>
            📊 Open Dashboard →
          </Link>
        </div>
      </section>
    </div>
  )
}
