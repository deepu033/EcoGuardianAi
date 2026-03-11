import { useState } from 'react'
import { mapMarkers, zoneStats } from '../data/mockData'

const MARKER_EMOJI = {
  vehicle:   '🚛',
  pothole:   '🕳️',
  pollution: '⚠️',
  tree:      '🌳',
}

const MARKER_COLORS = {
  vehicle:   'vehicle',
  pothole:   'pothole',
  pollution: 'pollution',
  tree:      'tree',
}

const LEGEND = [
  { type:'vehicle',   color:'var(--green-400)',  label:'Sprinkler Vehicles' },
  { type:'pothole',   color:'var(--red-400)',    label:'Pothole Locations'  },
  { type:'pollution', color:'var(--yellow-400)', label:'High Pollution Areas'},
  { type:'tree',      color:'var(--cyan-400)',   label:'Tree Watering Zones'},
]

function TooltipContent({ marker }) {
  const d = marker.detail
  if (marker.type === 'vehicle') return (
    <>
      <h4>🚛 {d.id}</h4>
      <p>Zone: <span>{d.zone}</span></p>
      <p>PM2.5: <span style={{ color: d.pm25 > 100 ? 'var(--red-400)' : d.pm25 > 55 ? 'var(--yellow-400)' : 'var(--green-400)' }}>{d.pm25} µg/m³</span></p>
      <p>PM10: <span>{d.pm10} µg/m³</span></p>
      <p>Sprinkler: <span style={{ color: d.sprinkler === 'Active' ? 'var(--green-400)' : 'var(--text-muted)' }}>{d.sprinkler}</span></p>
    </>
  )
  if (marker.type === 'pothole') return (
    <>
      <h4>🕳️ Pothole {d.id}</h4>
      <p>Zone: <span>{d.zone}</span></p>
      <p>Size: <span>{d.size}</span></p>
      <p>Severity: <span style={{ color: d.severity === 'High' ? 'var(--red-400)' : 'var(--yellow-400)' }}>{d.severity}</span></p>
    </>
  )
  if (marker.type === 'pollution') return (
    <>
      <h4>⚠️ Hotspot {d.id}</h4>
      <p>Zone: <span>{d.zone}</span></p>
      <p>PM2.5: <span style={{ color:'var(--red-400)' }}>{d.pm25} µg/m³</span></p>
      <p>PM10: <span style={{ color:'var(--red-400)' }}>{d.pm10} µg/m³</span></p>
      <p>Status: <span style={{ color: d.status === 'Critical' ? 'var(--red-400)' : 'var(--yellow-400)' }}>{d.status}</span></p>
    </>
  )
  if (marker.type === 'tree') return (
    <>
      <h4>🌳 Tree Zone {d.id}</h4>
      <p>Zone: <span>{d.zone}</span></p>
      <p>Trees: <span>{d.trees}</span></p>
      <p>Soil Moisture: <span>{d.moisture}</span></p>
      <p>Watering: <span style={{ color: d.watering === 'Active' ? 'var(--green-400)' : 'var(--text-muted)' }}>{d.watering}</span></p>
    </>
  )
  return null
}

export default function MapMonitoring() {
  const [activeMarker, setActiveMarker] = useState(null)
  const [filter, setFilter] = useState('all')

  const visibleMarkers = filter === 'all'
    ? mapMarkers
    : mapMarkers.filter(m => m.type === filter)

  return (
    <div style={{ paddingBottom:60 }}>
      <div className="container">

        {/* ── Header ────────────────────────────── */}
        <div className="page-header">
          <div className="badge">🗺️ Live Map</div>
          <h1>Map Monitoring</h1>
          <p>Interactive real-time city map — vehicles, pollution hotspots, potholes, and tree watering zones.</p>
        </div>

        {/* ── Filter strip ─────────────────────── */}
        <div className="filter-tabs" style={{ marginBottom:20 }}>
          {[
            { key:'all',       label:'All Markers'     },
            { key:'vehicle',   label:'🚛 Vehicles'      },
            { key:'pothole',   label:'🕳️ Potholes'      },
            { key:'pollution', label:'⚠️ Pollution'     },
            { key:'tree',      label:'🌳 Tree Zones'    },
          ].map(f => (
            <button
              key={f.key}
              className={`filter-tab ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* ── Main layout ──────────────────────── */}
        <div className="map-layout">

          {/* Map canvas */}
          <div className="map-container animate-in">
            <div className="map-canvas" onClick={() => setActiveMarker(null)}>
              {/* Grid */}
              <div className="map-grid" />

              {/* City label overlay */}
              <div style={{ position:'absolute', top:16, left:16, fontFamily:'var(--font-display)', fontSize:11, fontWeight:700, color:'var(--text-muted)', letterSpacing:2, textTransform:'uppercase', background:'rgba(10,15,26,0.6)', padding:'4px 10px', borderRadius:4 }}>
                Smart City – Grid View
              </div>

              {/* Road lines (decorative) */}
              {[25, 50, 75].map(p => (
                <div key={`h${p}`} style={{ position:'absolute', top:`${p}%`, left:0, right:0, height:1, background:'rgba(255,255,255,0.04)' }} />
              ))}
              {[33, 66].map(p => (
                <div key={`v${p}`} style={{ position:'absolute', left:`${p}%`, top:0, bottom:0, width:1, background:'rgba(255,255,255,0.04)' }} />
              ))}

              {/* Markers */}
              {visibleMarkers.map(m => (
                <div
                  key={m.id}
                  className="map-marker"
                  style={{ top:`${m.top}%`, left:`${m.left}%` }}
                  onClick={e => { e.stopPropagation(); setActiveMarker(activeMarker?.id === m.id ? null : m) }}
                >
                  <div className={`marker-icon ${MARKER_COLORS[m.type]}`}>
                    <div className="marker-ping" />
                    <span style={{ fontSize:15, position:'relative', zIndex:1 }}>{MARKER_EMOJI[m.type]}</span>
                  </div>
                  <div style={{ fontSize:8, textAlign:'center', marginTop:3, color:'var(--text-muted)', fontFamily:'var(--font-display)', fontWeight:700 }}>
                    {m.label}
                  </div>

                  {/* Tooltip */}
                  {activeMarker?.id === m.id && (
                    <div className="map-tooltip">
                      <TooltipContent marker={m} />
                    </div>
                  )}
                </div>
              ))}

              {/* Legend */}
              <div className="map-legend">
                <div style={{ fontSize:9, fontWeight:700, color:'var(--text-muted)', letterSpacing:1, textTransform:'uppercase', marginBottom:8 }}>Legend</div>
                {LEGEND.map(l => (
                  <div key={l.type} className="legend-item">
                    <div className="legend-dot" style={{ background: l.color }} />
                    {l.label}
                  </div>
                ))}
              </div>

              {/* Zoom controls */}
              <div className="map-controls">
                {['+', '−', '⌖'].map(c => (
                  <button key={c} className="map-ctrl-btn" title="Map control">{c}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="map-sidebar">

            {/* Counts */}
            <div className="map-sidebar-card animate-in">
              <h3>Marker Summary</h3>
              {[
                { type:'vehicle',   label:'Active Vehicles',  count: mapMarkers.filter(m=>m.type==='vehicle').length,   color:'var(--green-400)'  },
                { type:'pothole',   label:'Pothole Alerts',   count: mapMarkers.filter(m=>m.type==='pothole').length,   color:'var(--red-400)'    },
                { type:'pollution', label:'Pollution Hotspots',count:mapMarkers.filter(m=>m.type==='pollution').length, color:'var(--yellow-400)' },
                { type:'tree',      label:'Tree Zones',       count: mapMarkers.filter(m=>m.type==='tree').length,      color:'var(--cyan-400)'   },
              ].map(s => (
                <div key={s.type} className="map-zone-item">
                  <span className="map-zone-name">{s.label}</span>
                  <span className="map-zone-val" style={{ color: s.color }}>{s.count}</span>
                </div>
              ))}
            </div>

            {/* Zone air quality */}
            <div className="map-sidebar-card animate-in">
              <h3>Zone Air Quality</h3>
              {zoneStats.map(z => (
                <div key={z.zone} style={{ marginBottom:12 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, marginBottom:4 }}>
                    <span style={{ color:'var(--text-secondary)', fontSize:11 }}>{z.zone.split('–')[0]}</span>
                    <span style={{
                      color: z.status === 'normal' ? 'var(--green-400)'
                           : z.status === 'moderate' ? 'var(--yellow-400)'
                           : 'var(--red-400)',
                      fontFamily:'var(--font-display)',
                      fontSize:11,
                      fontWeight:700,
                    }}>{z.pm25} µg/m³</span>
                  </div>
                  <div className="bar-track">
                    <div className={`bar-fill ${
                      z.status === 'normal' ? 'normal' :
                      z.status === 'moderate' ? 'moderate' : 'high'
                    }`} style={{ width:`${Math.min((z.pm25/200)*100,100)}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Active marker detail */}
            {activeMarker && (
              <div className="map-sidebar-card animate-in" style={{ border:'1px solid var(--border-light)' }}>
                <h3>Selected Marker</h3>
                <div style={{ fontSize:12, color:'var(--text-secondary)' }}>
                  <TooltipContent marker={activeMarker} />
                </div>
              </div>
            )}

            {!activeMarker && (
              <div className="map-sidebar-card" style={{ textAlign:'center', padding:20 }}>
                <div style={{ fontSize:24, marginBottom:8 }}>👆</div>
                <p style={{ fontSize:12, color:'var(--text-muted)' }}>Click any marker on the map to view details.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
