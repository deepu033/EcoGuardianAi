// ============================================================
//  EcoGuardian AI – Mock Data
// ============================================================

export const vehicles = [
  { id: 'EG-101', type: 'Sprinkler', location: 'Central Park', zone: 'Zone A', pm25: 82, pm10: 140, status: 'online', sprinkler: true,  speed: 18, battery: 87, tank: 72, lat: 28, lng: 42 },
  { id: 'EG-102', type: 'Sprinkler', location: 'MG Road',      zone: 'Zone B', pm25: 45, pm10: 80,  status: 'online', sprinkler: false, speed: 22, battery: 63, tank: 55, lat: 38, lng: 62 },
  { id: 'EG-103', type: 'Patrol',    location: 'Tech Corridor',zone: 'Zone C', pm25: 120, pm10: 195, status: 'warning',sprinkler: true,  speed: 12, battery: 41, tank: 30, lat: 55, lng: 30 },
  { id: 'EG-104', type: 'Sprinkler', location: 'River Bank',   zone: 'Zone A', pm25: 28, pm10: 55,  status: 'online', sprinkler: true,  speed: 16, battery: 92, tank: 88, lat: 65, lng: 55 },
  { id: 'EG-105', type: 'Patrol',    location: 'Old City',     zone: 'Zone D', pm25: 155, pm10: 220, status: 'warning',sprinkler: false, speed: 0,  battery: 15, tank: 10, lat: 22, lng: 72 },
  { id: 'EG-106', type: 'Sprinkler', location: 'North Junction',zone:'Zone B', pm25: 60, pm10: 105, status: 'online', sprinkler: false, speed: 25, battery: 78, tank: 60, lat: 48, lng: 80 },
  { id: 'EG-107', type: 'Patrol',    location: 'Airport Road', zone: 'Zone C', pm25: 35, pm10: 70,  status: 'online', sprinkler: true,  speed: 30, battery: 55, tank: 45, lat: 75, lng: 38 },
  { id: 'EG-108', type: 'Sprinkler', location: 'East Sector',  zone: 'Zone D', pm25: 180, pm10: 240, status: 'offline',sprinkler: false, speed: 0,  battery: 3,  tank: 0,  lat: 33, lng: 20 },
]

export const pollutionTrend = [
  { time: '00:00', pm25: 45, pm10: 80,  threshold: 75 },
  { time: '03:00', pm25: 38, pm10: 70,  threshold: 75 },
  { time: '06:00', pm25: 62, pm10: 110, threshold: 75 },
  { time: '09:00', pm25: 95, pm10: 160, threshold: 75 },
  { time: '12:00', pm25: 82, pm10: 140, threshold: 75 },
  { time: '15:00', pm25: 70, pm10: 125, threshold: 75 },
  { time: '18:00', pm25: 105,pm10: 175, threshold: 75 },
  { time: '21:00', pm25: 88, pm10: 155, threshold: 75 },
  { time: '23:59', pm25: 72, pm10: 130, threshold: 75 },
]

export const waterUsageTrend = [
  { time: '00:00', usage: 120, sprinkles: 3 },
  { time: '03:00', usage: 80,  sprinkles: 2 },
  { time: '06:00', usage: 200, sprinkles: 5 },
  { time: '09:00', usage: 350, sprinkles: 8 },
  { time: '12:00', usage: 280, sprinkles: 6 },
  { time: '15:00', usage: 320, sprinkles: 7 },
  { time: '18:00', usage: 410, sprinkles: 9 },
  { time: '21:00', usage: 260, sprinkles: 6 },
]

export const potholeData = [
  { zone: 'Zone A', detected: 4,  repaired: 2 },
  { zone: 'Zone B', detected: 7,  repaired: 5 },
  { zone: 'Zone C', detected: 12, repaired: 6 },
  { zone: 'Zone D', detected: 3,  repaired: 3 },
  { zone: 'Zone E', detected: 9,  repaired: 4 },
]

export const alerts = [
  {
    id: 1, type: 'critical',
    icon: '🔴',
    title: 'High Dust Pollution Detected',
    desc: 'PM2.5 levels in Old City Zone D reached 155 µg/m³ – 3× safe limit. Immediate sprinkling required.',
    location: 'Old City – Zone D',
    vehicle: 'EG-105',
    time: '2 min ago',
    unread: true,
  },
  {
    id: 2, type: 'warning',
    icon: '🟡',
    title: 'Large Pothole Detected',
    desc: 'AI camera on EG-103 flagged a 40cm pothole on Tech Corridor, Sector 7. Alert sent to public works.',
    location: 'Tech Corridor – Sector 7',
    vehicle: 'EG-103',
    time: '8 min ago',
    unread: true,
  },
  {
    id: 3, type: 'warning',
    icon: '🟡',
    title: 'Water Tank Running Low',
    desc: 'Vehicle EG-105 tank at 10%. Nearest refill station is 2.3 km away. Consider rerouting.',
    location: 'Old City',
    vehicle: 'EG-105',
    time: '15 min ago',
    unread: true,
  },
  {
    id: 4, type: 'critical',
    icon: '🔴',
    title: 'Vehicle EG-108 Offline',
    desc: 'No signal from EG-108 for 22 minutes. Battery critically low at 3%. Last known location: East Sector.',
    location: 'East Sector – Zone D',
    vehicle: 'EG-108',
    time: '22 min ago',
    unread: false,
  },
  {
    id: 5, type: 'info',
    icon: '🔵',
    title: 'Tree Watering Zone Activated',
    desc: 'Soil moisture sensors triggered automatic watering for 42 trees along River Bank. Estimated 18 min cycle.',
    location: 'River Bank – Zone A',
    vehicle: 'EG-104',
    time: '34 min ago',
    unread: false,
  },
  {
    id: 6, type: 'success',
    icon: '🟢',
    title: 'PM2.5 Back to Safe Levels',
    desc: 'Central Park Zone A pollution normalized to 28 µg/m³ after 40-minute sprinkling session.',
    location: 'Central Park – Zone A',
    vehicle: 'EG-101',
    time: '1 hr ago',
    unread: false,
  },
  {
    id: 7, type: 'warning',
    icon: '🟡',
    title: 'PM10 Moderate – Zone B',
    desc: 'MG Road Zone B PM10 reading at 105 µg/m³. Sprinkler vehicle dispatched.',
    location: 'MG Road – Zone B',
    vehicle: 'EG-106',
    time: '1.5 hr ago',
    unread: false,
  },
  {
    id: 8, type: 'info',
    icon: '🔵',
    title: 'Scheduled Maintenance Reminder',
    desc: 'Vehicle EG-102 is due for sensor calibration in 3 days. Schedule a maintenance window.',
    location: 'Depot – Central',
    vehicle: 'EG-102',
    time: '2 hr ago',
    unread: false,
  },
]

export const mapMarkers = [
  { id: 'm1', type: 'vehicle',   top: 28, left: 42, label: 'EG-101', detail: { id:'EG-101', pm25:82, pm10:140, sprinkler:'Active',   zone:'Central Park'  } },
  { id: 'm2', type: 'vehicle',   top: 38, left: 62, label: 'EG-102', detail: { id:'EG-102', pm25:45, pm10:80,  sprinkler:'Inactive', zone:'MG Road'       } },
  { id: 'm3', type: 'vehicle',   top: 55, left: 30, label: 'EG-103', detail: { id:'EG-103', pm25:120,pm10:195, sprinkler:'Active',   zone:'Tech Corridor' } },
  { id: 'm4', type: 'vehicle',   top: 65, left: 55, label: 'EG-104', detail: { id:'EG-104', pm25:28, pm10:55,  sprinkler:'Active',   zone:'River Bank'    } },
  { id: 'm5', type: 'pothole',   top: 50, left: 35, label: 'P-007',  detail: { id:'P-007',  size:'40cm', severity:'High', zone:'Tech Corridor'            } },
  { id: 'm6', type: 'pothole',   top: 70, left: 70, label: 'P-012',  detail: { id:'P-012',  size:'22cm', severity:'Med',  zone:'North Junction'           } },
  { id: 'm7', type: 'pollution', top: 22, left: 72, label: 'H-01',   detail: { id:'H-01',   pm25:155, pm10:220, status:'Critical',  zone:'Old City'      } },
  { id: 'm8', type: 'pollution', top: 42, left: 18, label: 'H-02',   detail: { id:'H-02',   pm25:105, pm10:175, status:'Moderate',  zone:'West District' } },
  { id: 'm9', type: 'tree',      top: 60, left: 48, label: 'T-Zone1',detail: { id:'TZ-1',   trees:42,  moisture:'32%',   watering:'Active', zone:'River Bank' } },
  { id:'m10', type: 'tree',      top: 32, left: 55, label: 'T-Zone2',detail: { id:'TZ-2',   trees:28,  moisture:'58%',   watering:'Idle',   zone:'Central Park' } },
]

export const zoneStats = [
  { zone: 'Zone A – Central Park', pm25: 45, pm10: 80,  status: 'normal' },
  { zone: 'Zone B – MG Road',      pm25: 60, pm10: 105, status: 'moderate' },
  { zone: 'Zone C – Tech Corridor',pm25: 120,pm10: 195, status: 'high' },
  { zone: 'Zone D – Old City',     pm25: 155,pm10: 220, status: 'critical' },
]
