/**
 * Geolocation & Haversine Distance Engine
 * Menghitung jarak akurat antar koordinat GPS di permukaan bumi (dalam kilometer).
 */

const EARTH_RADIUS_KM = 6371;

const toRadians = (deg) => (deg * Math.PI) / 180;

/**
 * Menghitung jarak antara dua titik koordinat menggunakan rumus Haversine.
 * @param {number} lat1
 * @param {number} lng1
 * @param {number} lat2
 * @param {number} lng2
 * @returns {number|null} Jarak dalam kilometer
 */
export function calculateHaversineKm(lat1, lng1, lat2, lng2) {
  if (
    typeof lat1 !== 'number' ||
    typeof lng1 !== 'number' ||
    typeof lat2 !== 'number' ||
    typeof lng2 !== 'number' ||
    Number.isNaN(lat1) ||
    Number.isNaN(lng1) ||
    Number.isNaN(lat2) ||
    Number.isNaN(lng2)
  ) {
    return null;
  }

  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

/**
 * Memformat jarak kilometer menjadi 1 angka di belakang koma (contoh: "3.4 km").
 * @param {number|null} km
 * @returns {string}
 */
export function formatDistanceKm(km) {
  if (typeof km !== 'number' || Number.isNaN(km)) return '';
  return `${km.toFixed(1)} km`;
}

/**
 * Membuat URL rute navigasi Google Maps menuju koordinat tujuan.
 * @param {number} lat
 * @param {number} lng
 * @returns {string}
 */
export function buildGoogleMapsUrl(lat, lng) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

/**
 * Mengambil koordinat GPS user menggunakan HTML5 Geolocation API.
 * Mengembalikan Promise dengan error terstruktur untuk fallback UX.
 * @param {{ timeout?: number }} [options]
 * @returns {Promise<{ lat: number, lng: number }>}
 */
export function requestBrowserLocation(options = {}) {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      reject({
        code: 'UNSUPPORTED',
        message: 'Browser Anda tidak mendukung layanan GPS Geolocation.',
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (err) => {
        if (err.code === 1) {
          reject({
            code: 'PERMISSION_DENIED',
            message:
              'Izin lokasi ditolak. Pilih titik awal manual agar kami tetap bisa menghitung jarak perjalanan Anda.',
          });
        } else if (err.code === 3) {
          reject({
            code: 'TIMEOUT',
            message:
              'Waktu pencarian sinyal GPS habis. Anda dapat mencoba lagi atau memilih lokasi manual.',
          });
        } else {
          reject({
            code: 'UNAVAILABLE',
            message:
              'Lokasi GPS saat ini tidak tersedia. Silakan pilih titik awal manual dari daftar kota di Jawa Tengah.',
          });
        }
      },
      {
        enableHighAccuracy: true,
        timeout: options.timeout ?? 9000,
        maximumAge: 60000,
      }
    );
  });
}
