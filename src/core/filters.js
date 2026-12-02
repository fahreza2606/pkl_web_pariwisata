import { calculateHaversineKm } from './geo.js';

/**
 * Normalisasi teks untuk pencarian case-insensitive.
 */
const norm = (str) => String(str || '').toLowerCase().trim();

/**
 * Menyaring dan mengurutkan daftar destinasi pariwisata.
 */
export function filterDestinations(destinations, criteria = {}, userLocation = null) {
  const {
    search = '',
    region = 'all',
    corridor = 'all',
    category = 'all',
    priceRange = 'all',
    mood = 'all',
    maxDistanceKm = 'all',
    sortBy = 'popular',
  } = criteria;

  const q = norm(search);

  let results = destinations.map((item) => {
    const distanceKm =
      userLocation?.active && userLocation.lat != null && userLocation.lng != null
        ? calculateHaversineKm(
            userLocation.lat,
            userLocation.lng,
            item.coordinates.lat,
            item.coordinates.lng
          )
        : null;
    return { ...item, distanceKm };
  });

  results = results.filter((item) => {
    if (region !== 'all' && item.region !== region) return false;
    if (corridor !== 'all' && item.corridor !== corridor) return false;
    if (category !== 'all' && item.category !== category) return false;
    if (priceRange === 'free' && item.price > 0) return false;
    if (priceRange === 'paid' && item.price === 0) return false;
    if (mood !== 'all' && !(item.tags || []).includes(mood)) return false;

    if (
      userLocation?.active &&
      maxDistanceKm !== 'all' &&
      item.distanceKm !== null &&
      item.distanceKm > Number(maxDistanceKm)
    ) {
      return false;
    }

    if (q) {
      const haystack = [
        item.name,
        item.region,
        item.corridor,
        item.category,
        item.shortDesc,
        ...(item.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  results.sort((a, b) => {
    if (sortBy === 'nearest' && userLocation?.active) {
      return (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity);
    }
    if (sortBy === 'price_asc') {
      if (a.price !== b.price) return a.price - b.price;
      return b.rating - a.rating;
    }
    // Default: Terpopuler (rating + reviewCount)
    const scoreA = a.rating * 1000 + a.reviewCount;
    const scoreB = b.rating * 1000 + b.reviewCount;
    return scoreB - scoreA;
  });

  return results;
}

/**
 * Menyaring dan mengurutkan daftar kuliner & oleh-oleh.
 */
export function filterCulinary(culinaryList, criteria = {}, userLocation = null) {
  const {
    search = '',
    type = 'all',
    region = 'all',
    maxDistanceKm = 'all',
    sortBy = 'popular',
  } = criteria;

  const q = norm(search);

  let results = culinaryList.map((item) => {
    const distanceKm =
      userLocation?.active && userLocation.lat != null && userLocation.lng != null
        ? calculateHaversineKm(
            userLocation.lat,
            userLocation.lng,
            item.coordinates.lat,
            item.coordinates.lng
          )
        : null;
    return { ...item, distanceKm };
  });

  results = results.filter((item) => {
    if (type !== 'all' && item.type !== type) return false;
    if (region !== 'all' && item.region !== region) return false;

    if (
      userLocation?.active &&
      maxDistanceKm !== 'all' &&
      item.distanceKm !== null &&
      item.distanceKm > Number(maxDistanceKm)
    ) {
      return false;
    }

    if (q) {
      const spotNames = (item.spots || []).map((s) => `${s.name} ${s.address}`).join(' ');
      const haystack = [
        item.name,
        item.region,
        item.type,
        item.flavorDesc,
        spotNames,
        ...(item.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  results.sort((a, b) => {
    if (sortBy === 'nearest' && userLocation?.active) {
      return (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity);
    }
    if (sortBy === 'price_asc') {
      return a.price - b.price;
    }
    return b.rating * 1000 + b.reviewCount - (a.rating * 1000 + a.reviewCount);
  });

  return results;
}

/**
 * Smart Personalization Engine ("Rekomendasi Untukmu")
 * Membaca riwayat kategori & kabupaten/kota dari localStorage untuk merekomendasikan destinasi serupa.
 */
export function getPersonalizedDestinations(destinations, history, limit = 4) {
  const categoryScores = history?.categories || {};
  const regionScores = history?.regions || {};
  const hasHistory =
    Object.keys(categoryScores).length > 0 || Object.keys(regionScores).length > 0;

  if (!hasHistory) {
    const fallback = [...destinations]
      .filter((d) => d.isPopular)
      .sort((a, b) => b.rating * 1000 + b.reviewCount - (a.rating * 1000 + a.reviewCount))
      .slice(0, limit);
    return {
      hasHistory: false,
      reason: 'Kurasi unggulan Jawa Tengah untuk memulai eksplorasimu',
      items: fallback,
    };
  }

  const topCategory = Object.entries(categoryScores).sort((a, b) => b[1] - a[1])[0]?.[0];
  const topRegion = Object.entries(regionScores).sort((a, b) => b[1] - a[1])[0]?.[0];

  const scored = destinations.map((dest) => {
    const catWeight = (categoryScores[dest.category] || 0) * 3;
    const regWeight = (regionScores[dest.region] || 0) * 2.5;
    const qualityWeight = dest.rating * 0.5;
    const score = catWeight + regWeight + qualityWeight;
    return { dest, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const reasonParts = [];
  if (topCategory) reasonParts.push(topCategory);
  if (topRegion) reasonParts.push(topRegion);

  return {
    hasHistory: true,
    reason: `Berdasarkan minatmu pada ${reasonParts.join(' • ')}`,
    items: scored.slice(0, limit).map((s) => s.dest),
  };
}

/**
 * Smart Cross-Linking Engine ("Sekitar Destinasi Ini")
 * Menghitung:
 * (a) Kuliner terdekat
 * (b) Destinasi wisata searah dalam radius <= 10 km
 * (c) Paket biro perjalanan yang mencakup destinasi ini
 */
export function getDestinationCrossLinks(dest, { destinations, culinary, packages, agencies }) {
  const nearbyCulinary = culinary
    .map((item) => ({
      ...item,
      distanceFromDestKm: calculateHaversineKm(
        dest.coordinates.lat,
        dest.coordinates.lng,
        item.coordinates.lat,
        item.coordinates.lng
      ),
    }))
    .sort((a, b) => (a.distanceFromDestKm ?? Infinity) - (b.distanceFromDestKm ?? Infinity))
    .slice(0, 4);

  const nearbyDestinations = destinations
    .filter((other) => other.id !== dest.id)
    .map((other) => ({
      ...other,
      distanceFromDestKm: calculateHaversineKm(
        dest.coordinates.lat,
        dest.coordinates.lng,
        other.coordinates.lat,
        other.coordinates.lng
      ),
    }))
    .filter((other) => other.distanceFromDestKm !== null && other.distanceFromDestKm <= 10)
    .sort((a, b) => a.distanceFromDestKm - b.distanceFromDestKm);

  const agencyMap = new Map(agencies.map((ag) => [ag.id, ag]));
  const matchingPackages = packages
    .filter((pkg) => (pkg.destinationIds || []).includes(dest.id))
    .map((pkg) => ({
      ...pkg,
      agency: agencyMap.get(pkg.agencyId) || null,
    }));

  return {
    nearbyCulinary,
    nearbyDestinations,
    matchingPackages,
  };
}

/**
 * Pencarian global real-time untuk Smart Search Bar di Hero.
 */
export function globalSmartSearch(query, { destinations, culinary, packages, agencies }) {
  const q = norm(query);
  if (!q) return { destinations: [], culinary: [], packages: [] };

  const matchedDestinations = destinations
    .filter((d) =>
      [d.name, d.region, d.category, ...(d.tags || [])].join(' ').toLowerCase().includes(q)
    )
    .slice(0, 4);

  const matchedCulinary = culinary
    .filter((c) =>
      [c.name, c.region, c.type, ...(c.tags || [])].join(' ').toLowerCase().includes(q)
    )
    .slice(0, 3);

  const agencyMap = new Map(agencies.map((a) => [a.id, a]));
  const matchedPackages = packages
    .filter((p) => {
      const ag = agencyMap.get(p.agencyId);
      return [p.title, p.routeSummary, ag?.name || '', ag?.region || '']
        .join(' ')
        .toLowerCase()
        .includes(q);
    })
    .slice(0, 3);

  return {
    destinations: matchedDestinations,
    culinary: matchedCulinary,
    packages: matchedPackages,
  };
}
