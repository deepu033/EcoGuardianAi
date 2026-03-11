import { useState, useMemo } from 'react'
import AlertCard from '../components/AlertCard'
import { alerts } from '../data/mockData'

const TYPE_FILTERS = [
  { key:'all',      label:'All Alerts' },
  { key:'critical', label:'🔴 Critical' },
  { key:'warning',  label:'🟡 Warning'  },
  { key:'info',     label:'🔵 Info'     },
  { key:'success',  label:'🟢 Resolved' },
]

function AlertsSummary({ data }) {
  const counts = {
    critical: data.filter(a => a.type === 'critical').length,
    warning:  data.filter(a => a.type === 'warning').length,
    info:     data.filter(a => a.type === 'info').length,
    success:  data.filter(a => a.type === 'success').length,
    unread:   data.filter(a => a.unread).length,
  }

  return (
    <div className="alerts-summary-card animate-in">
      <h3>Summary</h3>
      {[
        { label:'Critical',  count: counts.critical, color:'var(--red-400)',    icon:'🔴' },
        { label:'Warning',   count: counts.warning,  color:'var(--yellow-400)', icon:'🟡' },
        { label:'Info',      count: counts.info,     color:'var(--blue-400)',   icon:'🔵' },
        { label:'Resolved',  count: counts.success,  color:'var(--green-400)',  icon:'🟢' },
      ].map(s => (
        <div className="summary-row" key={s.label}>
          <span className="summary-label">{s.icon} {s.label}</span>
          <span className="summary-count" style={{ color: s.color }}>{s.count}</span>
        </div>
      ))}
      <div className="summary-row">
        <span className="summary-label">📬 Unread</span>
        <span className="summary-count" style={{ color:'var(--green-400)' }}>{counts.unread}</span>
      </div>
    </div>
  )
}

function QuickStats() {
  return (
    <div className="alerts-summary-card animate-in" style={{ marginTop:12 }}>
      <h3>System Health</h3>
      {[
        { label:'Vehicles Online',  value:'6/8',   color:'var(--green-400)'  },
        { label:'Avg PM2.5',        value:'82',     color:'var(--yellow-400)' },
        { label:'Potholes Today',   value:'35',     color:'var(--red-400)'    },
        { label:'Trees Watered',    value:'112',    color:'var(--cyan-400)'   },
        { label:'Water Used',       value:'2.1k L', color:'var(--blue-400)'   },
      ].map(s => (
        <div className="summary-row" key={s.label}>
          <span className="summary-label">{s.label}</span>
          <span className="summary-count" style={{ color: s.color }}>{s.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function Alerts() {
  const [filter, setFilter]     = useState('all')
  const [showUnread, setUnread] = useState(false)

  const filtered = useMemo(() => {
    return alerts.filter(a => {
      const matchType   = filter === 'all' || a.type === filter
      const matchUnread = !showUnread || a.unread
      return matchType && matchUnread
    })
  }, [filter, showUnread])

  const unreadCount = alerts.filter(a => a.unread).length

  return (
    <div style={{ paddingBottom:60 }}>
      <div className="container">

        {/* ── Header ────────────────────────────── */}
        <div className="page-header">
          <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
            <div>
              <div className="badge">🚨 System Alerts</div>
              <h1>
                Alerts
                {unreadCount > 0 && (
                  <span style={{ marginLeft:12, background:'var(--red-400)', color:'white', fontSize:13, fontWeight:700, padding:'2px 10px', borderRadius:20, fontFamily:'var(--font-body)', verticalAlign:'middle' }}>
                    {unreadCount} new
                  </span>
                )}
              </h1>
              <p>Real-time system alerts for pollution levels, potholes, vehicle faults, and more.</p>
            </div>
            <button
              className={`filter-tab ${showUnread ? 'active' : ''}`}
              onClick={() => setUnread(v => !v)}
              style={{ height:'fit-content', alignSelf:'center' }}
            >
              📬 Unread Only
            </button>
          </div>
        </div>

        {/* ── Filters ──────────────────────────── */}
        <div className="filter-tabs" style={{ marginBottom:24 }}>
          {TYPE_FILTERS.map(f => (
            <button
              key={f.key}
              className={`filter-tab ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* ── Layout ───────────────────────────── */}
        <div className="alerts-layout">

          {/* Alert list */}
          <div>
            <div style={{ fontSize:12, color:'var(--text-muted)', marginBottom:12 }}>
              Showing <strong style={{ color:'var(--text-secondary)' }}>{filtered.length}</strong> alert{filtered.length !== 1 ? 's' : ''}
            </div>

            {filtered.length > 0 ? (
              <div className="alert-list stagger">
                {filtered.map(a => <AlertCard key={a.id} alert={a} />)}
              </div>
            ) : (
              <div style={{ textAlign:'center', padding:'48px 0', color:'var(--text-muted)' }}>
                <div style={{ fontSize:36, marginBottom:10 }}>✅</div>
                <p style={{ fontSize:14, fontWeight:600, color:'var(--text-secondary)' }}>No alerts in this category</p>
                <p style={{ fontSize:12, marginTop:4 }}>All systems are running normally.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <AlertsSummary data={alerts} />
            <QuickStats />

            {/* Recent timeline */}
            <div className="alerts-summary-card animate-in" style={{ marginTop:12 }}>
              <h3>Recent Timeline</h3>
              <div style={{ position:'relative', paddingLeft:16 }}>
                <div style={{ position:'absolute', left:5, top:0, bottom:0, width:1, background:'var(--border)' }} />
                {alerts.slice(0, 5).map(a => (
                  <div key={a.id} style={{ position:'relative', marginBottom:12, paddingLeft:16 }}>
                    <div style={{
                      position:'absolute', left:-10, top:3,
                      width:8, height:8, borderRadius:'50%',
                      background: a.type === 'critical' ? 'var(--red-400)'
                                : a.type === 'warning'  ? 'var(--yellow-400)'
                                : a.type === 'success'  ? 'var(--green-400)'
                                : 'var(--blue-400)',
                    }} />
                    <p style={{ fontSize:11, fontWeight:600, color:'var(--text-primary)', lineHeight:1.3 }}>{a.title}</p>
                    <p style={{ fontSize:10, color:'var(--text-muted)', marginTop:2 }}>{a.time} · {a.vehicle}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
