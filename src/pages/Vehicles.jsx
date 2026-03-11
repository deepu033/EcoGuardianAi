import { useState, useMemo } from 'react'
import VehicleCard from '../components/VehicleCard'
import { vehicles } from '../data/mockData'

const FILTERS = [
  { key:'all',     label:'All Vehicles' },
  { key:'online',  label:'🟢 Online'    },
  { key:'warning', label:'🟡 Warning'   },
  { key:'offline', label:'🔴 Offline'   },
]

const POLLUTION_FILTERS = [
  { key:'all',      label:'Any Pollution' },
  { key:'normal',   label:'✅ Good'        },
  { key:'moderate', label:'🟡 Moderate'    },
  { key:'high',     label:'🔴 Hazardous'   },
]

function getPollLevel(pm25) {
  if (pm25 < 55)  return 'normal'
  if (pm25 < 100) return 'moderate'
  return 'high'
}

export default function Vehicles() {
  const [search, setSearch]     = useState('')
  const [statusF, setStatusF]   = useState('all')
  const [pollF, setPollF]       = useState('all')

  const filtered = useMemo(() => {
    return vehicles.filter(v => {
      const matchSearch = v.id.toLowerCase().includes(search.toLowerCase()) ||
                          v.location.toLowerCase().includes(search.toLowerCase()) ||
                          v.zone.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusF === 'all' || v.status === statusF
      const matchPoll   = pollF   === 'all' || getPollLevel(v.pm25) === pollF
      return matchSearch && matchStatus && matchPoll
    })
  }, [search, statusF, pollF])

  const counts = {
    online:  vehicles.filter(v => v.status === 'online').length,
    warning: vehicles.filter(v => v.status === 'warning').length,
    offline: vehicles.filter(v => v.status === 'offline').length,
  }

  return (
    <div style={{ paddingBottom:60 }}>
      <div className="container">

        {/* ── Header ────────────────────────────── */}
        <div className="page-header">
          <div className="badge">🚛 Fleet Management</div>
          <h1>Vehicles</h1>
          <p>Monitor and manage all EcoGuardian sprinkler and patrol vehicles in real time.</p>
        </div>

        {/* ── Summary stats ────────────────────── */}
        <div className="stat-grid" style={{ gridTemplateColumns:'repeat(4,1fr)', marginBottom:28 }}>
          {[
            { label:'Total Fleet',      value: vehicles.length, color:'blue',   icon:'🚛' },
            { label:'Online',           value: counts.online,   color:'green',  icon:'🟢' },
            { label:'Warning',          value: counts.warning,  color:'yellow', icon:'🟡' },
            { label:'Offline',          value: counts.offline,  color:'red',    icon:'🔴' },
          ].map(s => (
            <div key={s.label} className={`stat-card ${s.color} animate-in`}>
              <div className={`stat-icon ${s.color}`}><span style={{ fontSize:20 }}>{s.icon}</span></div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          ))}
        </div>

        {/* ── Controls ─────────────────────────── */}
        <div className="vehicles-header">
          {/* Search */}
          <div className="search-bar">
            <span style={{ fontSize:14, color:'var(--text-muted)' }}>🔍</span>
            <input
              type="text"
              placeholder="Search vehicles by ID, location, or zone…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', fontSize:14, padding:0 }}
              >✕</button>
            )}
          </div>

          {/* Status filter */}
          <div className="filter-tabs">
            {FILTERS.map(f => (
              <button
                key={f.key}
                className={`filter-tab ${statusF === f.key ? 'active' : ''}`}
                onClick={() => setStatusF(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Pollution filter */}
          <div className="filter-tabs">
            {POLLUTION_FILTERS.map(f => (
              <button
                key={f.key}
                className={`filter-tab ${pollF === f.key ? 'active' : ''}`}
                onClick={() => setPollF(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div style={{ fontSize:12, color:'var(--text-muted)', marginBottom:16 }}>
          Showing <strong style={{ color:'var(--text-secondary)' }}>{filtered.length}</strong> of {vehicles.length} vehicles
          {search && <span> — results for "<strong style={{ color:'var(--green-400)' }}>{search}</strong>"</span>}
        </div>

        {/* ── Vehicle Grid ─────────────────────── */}
        {filtered.length > 0 ? (
          <div className="vehicle-grid stagger">
            {filtered.map(v => <VehicleCard key={v.id} vehicle={v} />)}
          </div>
        ) : (
          <div style={{ textAlign:'center', padding:'60px 0', color:'var(--text-muted)' }}>
            <div style={{ fontSize:40, marginBottom:12 }}>🔍</div>
            <p style={{ fontSize:15, fontWeight:600, color:'var(--text-secondary)' }}>No vehicles match your search</p>
            <p style={{ fontSize:13, marginTop:6 }}>Try adjusting your filters or search query.</p>
            <button
              className="btn-secondary"
              onClick={() => { setSearch(''); setStatusF('all'); setPollF('all') }}
              style={{ marginTop:16 }}
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
