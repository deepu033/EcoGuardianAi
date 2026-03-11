import {
  ResponsiveContainer,
  AreaChart, Area,
  BarChart, Bar,
  LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine,
} from 'recharts'

/* ── Custom Tooltip ───────────────────────────── */
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border-light)',
      borderRadius: 10,
      padding: '10px 14px',
      fontSize: 12,
    }}>
      <p style={{ color:'var(--text-muted)', marginBottom:6 }}>{label}</p>
      {payload.map(p => (
        <div key={p.dataKey} style={{ color: p.color, fontWeight:600, marginBottom:2 }}>
          {p.name}: {p.value} {p.unit || ''}
        </div>
      ))}
    </div>
  )
}

/* ── Pollution Trend (Area) ──────────────────── */
export function PollutionTrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top:5, right:10, left:-10, bottom:0 }}>
        <defs>
          <linearGradient id="pm25Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#10b981" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="pm10Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#22d3ee" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 4" vertical={false} />
        <XAxis dataKey="time" tick={{ fill:'var(--text-muted)', fontSize:10 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill:'var(--text-muted)', fontSize:10 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize:11, color:'var(--text-secondary)', paddingTop:10 }} />
        <ReferenceLine y={75} stroke="var(--yellow-400)" strokeDasharray="4 4" label={{ value:'Safe', fill:'var(--yellow-400)', fontSize:10, position:'right' }} />
        <Area type="monotone" dataKey="pm25" name="PM2.5" stroke="#10b981" fill="url(#pm25Grad)" strokeWidth={2} dot={false} />
        <Area type="monotone" dataKey="pm10" name="PM10"  stroke="#22d3ee" fill="url(#pm10Grad)" strokeWidth={2} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

/* ── Water Usage (Bar) ───────────────────────── */
export function WaterUsageChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top:5, right:10, left:-10, bottom:0 }} barSize={18}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 4" vertical={false} />
        <XAxis dataKey="time" tick={{ fill:'var(--text-muted)', fontSize:10 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill:'var(--text-muted)', fontSize:10 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize:11, color:'var(--text-secondary)', paddingTop:10 }} />
        <Bar dataKey="usage"     name="Water (L)"   fill="#10b981" radius={[3,3,0,0]} />
        <Bar dataKey="sprinkles" name="Sprinkle Ops" fill="#22d3ee" radius={[3,3,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

/* ── Pothole Detection (Bar) ─────────────────── */
export function PotholeChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top:5, right:10, left:-10, bottom:0 }} barSize={22} barGap={4}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 4" vertical={false} />
        <XAxis dataKey="zone" tick={{ fill:'var(--text-muted)', fontSize:10 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill:'var(--text-muted)', fontSize:10 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize:11, color:'var(--text-secondary)', paddingTop:10 }} />
        <Bar dataKey="detected" name="Detected" fill="#f87171" radius={[3,3,0,0]} />
        <Bar dataKey="repaired" name="Repaired"  fill="#34d399" radius={[3,3,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

/* ── Small sparkline ─────────────────────────── */
export function SparkLine({ data, color = '#10b981' }) {
  return (
    <ResponsiveContainer width="100%" height={50}>
      <LineChart data={data}>
        <Line type="monotone" dataKey="pm25" stroke={color} strokeWidth={1.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default PollutionTrendChart
