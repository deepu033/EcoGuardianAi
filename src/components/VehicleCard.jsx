import { useState } from 'react'

function getPollutionLevel(pm25) {
  if (pm25 < 55)  return { level: 'normal',   label: 'Good',     cls: 'normal'   }
  if (pm25 < 100) return { level: 'moderate', label: 'Moderate', cls: 'moderate' }
  return               { level: 'high',     label: 'Hazardous',cls: 'high'     }
}

function getBarWidthPm25(val) {
  return Math.min((val / 200) * 100, 100)
}

export default function VehicleCard({ vehicle }) {
  const [sprinkler, setSprinkler] = useState(vehicle.sprinkler)
  const pollution = getPollutionLevel(vehicle.pm25)

  const statusCls = vehicle.status === 'online'  ? 'online'
                  : vehicle.status === 'warning' ? 'warning'
                  : 'offline'

  const statusLabel = vehicle.status === 'online'  ? '● Online'
                    : vehicle.status === 'warning' ? '⚠ Warning'
                    : '✕ Offline'

  return (
    <div className="vehicle-card animate-in">
      {/* Header */}
      <div className="vehicle-card-header">
        <div className="vehicle-id-block">
          <div className="vehicle-icon">🚛</div>
          <div>
            <div className="vehicle-id">{vehicle.id}</div>
            <div className="vehicle-type">{vehicle.type} Vehicle</div>
          </div>
        </div>
        <span className={`status-badge ${statusCls}`}>{statusLabel}</span>
      </div>

      {/* Location */}
      <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'var(--text-secondary)', marginBottom:12 }}>
        <span>📍</span>
        <span>{vehicle.location}</span>
        <span style={{ marginLeft:'auto', fontSize:11, color:'var(--text-muted)' }}>{vehicle.zone}</span>
      </div>

      {/* Stats */}
      <div className="vehicle-stats">
        <div className="v-stat">
          <div className="v-stat-label">PM2.5</div>
          <div className={`v-stat-value ${pollution.cls}`}>{vehicle.pm25} <span style={{ fontSize:9 }}>µg/m³</span></div>
        </div>
        <div className="v-stat">
          <div className="v-stat-label">PM10</div>
          <div className={`v-stat-value ${getPollutionLevel(vehicle.pm10 * 0.6).cls}`}>{vehicle.pm10} <span style={{ fontSize:9 }}>µg/m³</span></div>
        </div>
        <div className="v-stat">
          <div className="v-stat-label">Battery</div>
          <div className={`v-stat-value ${vehicle.battery > 30 ? 'normal' : vehicle.battery > 15 ? 'moderate' : 'high'}`}>
            {vehicle.battery}<span style={{ fontSize:9 }}>%</span>
          </div>
        </div>
        <div className="v-stat">
          <div className="v-stat-label">Tank</div>
          <div className={`v-stat-value ${vehicle.tank > 40 ? 'normal' : vehicle.tank > 20 ? 'moderate' : 'high'}`}>
            {vehicle.tank}<span style={{ fontSize:9 }}>%</span>
          </div>
        </div>
      </div>

      {/* Pollution bar */}
      <div className="pollution-bar">
        <div className="pollution-bar-label">
          <span>Air Quality – {pollution.label}</span>
          <span>{vehicle.pm25} µg/m³</span>
        </div>
        <div className="bar-track">
          <div
            className={`bar-fill ${pollution.cls}`}
            style={{ width: `${getBarWidthPm25(vehicle.pm25)}%` }}
          />
        </div>
      </div>

      {/* Sprinkler toggle */}
      <div className="sprinkler-row">
        <div className="sprinkler-label">
          <span>💧</span>
          <span>Water Sprinkler</span>
          <span style={{ color: sprinkler ? 'var(--green-400)' : 'var(--text-muted)', fontWeight:600, fontSize:11 }}>
            {sprinkler ? 'ACTIVE' : 'OFF'}
          </span>
        </div>
        <button
          className={`toggle-btn ${sprinkler ? 'on' : 'off'}`}
          onClick={() => setSprinkler(v => !v)}
          disabled={vehicle.status === 'offline'}
          title="Toggle sprinkler"
        />
      </div>

      {/* Speed indicator */}
      <div style={{ marginTop:12, display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:11, color:'var(--text-muted)' }}>
        <span>🚀 Speed: <strong style={{ color:'var(--text-primary)' }}>{vehicle.speed} km/h</strong></span>
        <span>🛰 GPS: Active</span>
      </div>
    </div>
  )
}
