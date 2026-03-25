export const mockZones = [
  { id: 1, name: "Jama Masjid Area", lat: 28.6507, lng: 77.2334, type: "religious", density: 87, status: "critical", vehicles: 1240 },
  { id: 2, name: "Golden Temple Road", lat: 31.6200, lng: 74.8765, type: "religious", density: 72, status: "high", vehicles: 980 },
  { id: 3, name: "Lal Chowk Market", lat: 34.0837, lng: 74.7973, type: "market", density: 65, status: "high", vehicles: 760 },
  { id: 4, name: "Tirupati Main Gate", lat: 13.6288, lng: 79.4192, type: "religious", density: 91, status: "critical", vehicles: 1450 },
  { id: 5, name: "Marina Beach Rd", lat: 13.0500, lng: 80.2824, type: "public", density: 45, status: "moderate", vehicles: 520 },
  { id: 6, name: "Connaught Place", lat: 28.6315, lng: 77.2167, type: "commercial", density: 58, status: "moderate", vehicles: 690 },
];

export const mockSignals = [
  { id: 1, location: "Jama Masjid Gate 1", zoneId: 1, green: 30, red: 60, yellow: 5, status: "auto", currentPhase: "red" },
  { id: 2, location: "Jama Masjid Gate 2", zoneId: 1, green: 25, red: 65, yellow: 5, status: "manual", currentPhase: "green" },
  { id: 3, location: "Golden Temple Entrance", zoneId: 2, green: 45, red: 45, yellow: 5, status: "auto", currentPhase: "green" },
  { id: 4, location: "Tirupati Bypass", zoneId: 4, green: 20, red: 70, yellow: 5, status: "override", currentPhase: "red" },
];

export const mockEvents = [
  { id: 1, name: "Eid-ul-Adha", date: "2025-06-07", time: "06:00", zoneId: 1, expectedCrowd: 50000, status: "upcoming", type: "religious" },
  { id: 2, name: "Republic Day Parade", date: "2026-01-26", time: "09:00", zoneId: 6, expectedCrowd: 100000, status: "upcoming", type: "national" },
  { id: 3, name: "Tirupati Brahmotsavam", date: "2025-09-25", time: "05:00", zoneId: 4, expectedCrowd: 75000, status: "planning", type: "religious" },
];

export const mockAlerts = [
  { id: 1, zone: "Tirupati Main Gate", severity: "critical", message: "Vehicle density exceeded 90%. Deploy traffic personnel.", time: "2 min ago", resolved: false },
  { id: 2, zone: "Jama Masjid Area", severity: "high", message: "Congestion building on Eastern approach road.", time: "8 min ago", resolved: false },
  { id: 3, zone: "Lal Chowk Market", severity: "moderate", message: "Parking overflow detected near Zone B.", time: "15 min ago", resolved: false },
  { id: 4, zone: "Lal Chowk Market", severity: "low", message: "Minor slowdown at intersection 3.", time: "22 min ago", resolved: true },
];

export const mockHourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  vehicles: Math.floor(200 + Math.random() * 1000 + (i > 7 && i < 10 ? 600 : 0) + (i > 17 && i < 20 ? 500 : 0)),
  density: Math.floor(20 + Math.random() * 60),
}));