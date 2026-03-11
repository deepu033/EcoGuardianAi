export default function AlertCard({ alert }) {
  const typeColors = {
    critical: 'critical',
    warning:  'warning',
    info:     'info',
    success:  'success',
  }
  const cls = typeColors[alert.type] || 'info'

  const icons = {
    critical: '🚨',
    warning:  '⚠️',
    info:     'ℹ️',
    success:  '✅',
  }

  return (
    <div className={`alert-card ${cls} animate-in`}>
      {/* Unread dot */}
      {alert.unread && <div className="alert-unread" style={{ position:'absolute', top:18, right:20 }} />}

      {/* Icon */}
      <div className={`alert-icon-wrap ${cls}`}>
        <span style={{ fontSize:18 }}>{icons[alert.type]}</span>
      </div>

      {/* Body */}
      <div className="alert-body">
        <div className="alert-title">
          {alert.title}
          <span className={`severity-chip ${cls}`}>{alert.type.toUpperCase()}</span>
        </div>
        <p className="alert-desc">{alert.desc}</p>
        <div className="alert-meta">
          <span className="alert-time">🕐 {alert.time}</span>
          <span className="alert-time">📍 {alert.location}</span>
          {alert.vehicle && (
            <span className="alert-time">🚛 {alert.vehicle}</span>
          )}
        </div>
      </div>
    </div>
  )
}
