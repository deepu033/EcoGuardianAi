import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PollutionTrendChart, WaterUsageChart, PotholeChart } from '../components/PollutionChart'
import { pollutionTrend, waterUsageTrend, potholeData, vehicles } from '../data/mockData'

const STATS = [
  { key:'pm25',    label:'PM2.5 Level',       value:'82',   unit:'µg/m³', color:'yellow', icon:'🌫️', trend:'up',    trendLabel:'+12% since 6am'      },
  { key:'pm10',    label:'PM10 Level',         value:'140',  unit:'µg/m³', color:'red',    icon:'💨', trend:'up',    trendLabel:'+8% since 6am'       },
  { key:'vehicles',label:'Active Vehicles',    value:'6',    unit:'/8',    color:'green',  icon:'🚛', trend:'stable',trendLabel:'2 vehicles inactive'  },
  { key:'potholes',label:'Potholes Detected',  value:'35',   unit:'today', color:'red',    icon:'🕳️', trend:'up',    trendLabel:'+5 new detections'   },
  { key:'water',   label:'Water Used Today',    value:'2.1k', unit:'L',     color:'cyan',   icon:'💧', trend:'down',  trendLabel:'-15% vs yesterday'   },
  { key:'trees',   label:'Trees Watered',       value:'112',  unit:'today', color:'green',  icon:'🌳', trend:'up',    trendLabel:'+22 since morning'   },
]

function useLiveClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function Dashboard() {
  const time = useLiveClock()

  return (
    <div style={{ padding:'0 0 60px' }}>
      <div className="container">

        {/* ── Page Header ──────────────────────────── */}
        <div className="page-header">
          <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
            <div>
              <div className="badge">📊 Live Dashboard</div>
              <h1>City Overview</h1>
              <p>Real-time environmental data across all active zones and vehicles.</p>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:900, color:'var(--green-400)' }}>
                {time.toLocaleTimeString()}
              </div>
              <div style={{ fontSize:12, color:'var(--text-muted)', marginTop:2 }}>
                {time.toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:6, justifyContent:'flex-end', marginTop:6 }}>
                <div className="status-dot" />
                <span style={{ fontSize:11, color:'var(--green-400)', fontWeight:600 }}>LIVE DATA</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stat Cards ──────────────────────────── */}
        <div className="stat-grid stagger">
          {STATS.map(s => (
            <div key={s.key} className={`stat-card ${s.color} animate-in`}>
              <div className={`stat-icon ${s.color}`}>
                <span style={{ fontSize:20 }}>{s.icon}</span>
              </div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">
                {s.value}
                <span className="stat-unit"> {s.unit}</span>
              </div>
              <div className={`stat-trend ${s.trend}`}>
                {s.trend === 'up' ? '▲' : s.trend === 'down' ? '▼' : '—'} {s.trendLabel}
              </div>
            </div>
          ))}
        </div>

        {/* ── Zone Health Bar ──────────────────────── */}
        <div className="card animate-in" style={{ marginBottom:24 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16, flexWrap:'wrap', gap:8 }}>
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:'var(--text-primary)' }}>Zone Air Quality Index</div>
              <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:2 }}>Live PM2.5 readings across monitored zones</div>
            </div>
            <span className="chart-badge live">● LIVE</span>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {[
              { z:'Zone A – Central Park',   pm25:45,  color:'normal'   },
              { z:'Zone B – MG Road',        pm25:60,  color:'moderate' },
              { z:'Zone C – Tech Corridor',  pm25:120, color:'high'     },
              { z:'Zone D – Old City',       pm25:155, color:'high'     },
              { z:'Zone E – River Bank',     pm25:28,  color:'normal'   },
            ].map(z => (
              <div key={z.z}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, marginBottom:4 }}>
                  <span style={{ color:'var(--text-secondary)' }}>{z.z}</span>
                  <span className={`v-stat-value ${z.color}`} style={{ fontSize:12, fontFamily:'var(--font-display)' }}>{z.pm25} µg/m³</span>
                </div>
                <div className="bar-track">
                  <div className={`bar-fill ${z.color}`} style={{ width:`${Math.min((z.pm25/200)*100,100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Charts ──────────────────────────────── */}
        <div className="chart-grid">
          {/* Pollution trend */}
          <div className="chart-card animate-in">
            <div className="chart-header">
              <div>
                <div className="chart-title">🌫️ Pollution Trend (24h)</div>
                <div className="chart-subtitle">PM2.5 + PM10 · µg/m³ · all zones avg</div>
              </div>
              <span className="chart-badge live">● LIVE</span>
            </div>
            <PollutionTrendChart data={pollutionTrend} />
          </div>

          {/* Water usage */}
          <div className="chart-card animate-in">
            <div className="chart-header">
              <div>
                <div className="chart-title">💧 Water Usage Today</div>
                <div className="chart-subtitle">Total litres consumed + sprinkle events</div>
              </div>
            </div>
            <WaterUsageChart data={waterUsageTrend} />
          </div>

          {/* Potholes */}
          <div className="chart-card animate-in">
            <div className="chart-header">
              <div>
                <div className="chart-title">🕳️ Pothole Detection by Zone</div>
                <div className="chart-subtitle">Detected vs repaired count</div>
              </div>
            </div>
            <PotholeChart data={potholeData} />
          </div>

          {/* Mini fleet status */}
          <div className="chart-card animate-in">
            <div className="chart-header">
              <div>
                <div className="chart-title">🚛 Fleet Status</div>
                <div className="chart-subtitle">All 8 vehicles · live status</div>
              </div>
              <Link to="/vehicles" style={{ fontSize:11, color:'var(--green-400)', textDecoration:'none', fontWeight:600 }}>
                View all →
              </Link>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:4 }}>
              {vehicles.map(v => {
                const pollCls = v.pm25 < 55 ? 'normal' : v.pm25 < 100 ? 'moderate' : 'high'
                const statCls = v.status === 'online' ? 'online' : v.status === 'warning' ? 'warning' : 'offline'
                return (
                  <div key={v.id} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'8px 12px', background:'var(--bg-secondary)', borderRadius:8, border:'1px solid var(--border)' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span style={{ fontSize:14 }}>🚛</span>
                      <div>
                        <div style={{ fontFamily:'var(--font-display)', fontSize:11, fontWeight:700, color:'var(--text-primary)' }}>{v.id}</div>
                        <div style={{ fontSize:10, color:'var(--text-muted)' }}>{v.location}</div>
                      </div>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span className={`v-stat-value ${pollCls}`} style={{ fontSize:11, fontFamily:'var(--font-display)' }}>{v.pm25}</span>
                      <span style={{ fontSize:9, color:'var(--text-muted)' }}>µg/m³</span>
                      <span className={`status-badge ${statCls}`} style={{ fontSize:9, padding:'2px 7px' }}>
                        {v.status}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* ── Quick actions ──────────────────────── */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:14, marginTop:8 }}>
          {[
            { to:'/map',      icon:'🗺️', label:'Live Map',         desc:'View all vehicles'     },
            { to:'/vehicles', icon:'🚛', label:'Manage Vehicles',  desc:'Fleet control panel'   },
            { to:'/alerts',   icon:'🚨', label:'View Alerts',      desc:'3 unread alerts'       },
            { to:'/about',    icon:'ℹ️', label:'About Project',    desc:'System documentation'  },
          ].map(a => (
            <Link key={a.to} to={a.to} style={{ textDecoration:'none' }}>
              <div className="card" style={{ textAlign:'center', transition:'var(--transition)', cursor:'pointer' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(16,185,129,0.35)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div style={{ fontSize:28, marginBottom:8 }}>{a.icon}</div>
                <div style={{ fontWeight:700, fontSize:13, color:'var(--text-primary)' }}>{a.label}</div>
                <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:3 }}>{a.desc}</div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  )
}
