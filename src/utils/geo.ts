import { District, BANGLADESH_DISTRICTS } from '@/data/districtsData';

// Haversine distance in km.
function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestDistrict(lat: number, lng: number): District {
  let nearest = BANGLADESH_DISTRICTS[0];
  let best = Infinity;
  for (const d of BANGLADESH_DISTRICTS) {
    const km = distanceKm(lat, lng, d.lat, d.lng);
    if (km < best) {
      best = km;
      nearest = d;
    }
  }
  return nearest;
}

// Rough bounding box. Anything outside it is treated as "not in Bangladesh".
export function isInBangladesh(lat: number, lng: number): boolean {
  return lat >= 20.5 && lat <= 26.7 && lng >= 88 && lng <= 92.7;
}
