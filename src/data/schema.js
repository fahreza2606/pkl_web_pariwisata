/**
 * Skema Relasi Data & Konstanta Portal Visit Jawa Tengah (Jateng Explore)
 */

export const CORRIDORS = [
  {
    id: 'Banyumas Raya',
    name: 'Banyumas Raya',
    subtitle: 'Barlingmascakeb: Lereng Slamet, Curug & Pesisir Selatan',
    regions: ['Banyumas', 'Kebumen', 'Purbalingga', 'Cilacap'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pantai_Menganti%2C_Kebumen%2C_Indonesia.jpg?width=1000',
    badge: '8 Destinasi',
  },
  {
    id: 'Kedu & Dieng',
    name: 'Kedu & Dataran Tinggi Dieng',
    subtitle: 'Mahakarya Borobudur, Negeri Atas Awan & Kawah Purba',
    regions: ['Magelang', 'Wonosobo', 'Banjarnegara'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bukit_Sikunir_Dieng_Plateau.jpg?width=1000',
    badge: '7 Destinasi',
  },
  {
    id: 'Semarang & Sekitarnya',
    name: 'Semarang & Sekitarnya',
    subtitle: 'Kota Pusaka Kolonial, Klenteng Agung & Dataran Ungaran',
    regions: ['Semarang'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kota_Lama_Semarang.jpg?width=1000',
    badge: '6 Destinasi',
  },
  {
    id: 'Solo Raya',
    name: 'Solo Raya',
    subtitle: 'Jantung Keraton Jawa, Lereng Lawu & Mata Air Klaten',
    regions: ['Surakarta', 'Karanganyar', 'Klaten'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Candi_Cetho%2C_karanganyar_jawa_tengah.jpg?width=1000',
    badge: '7 Destinasi',
  },
  {
    id: 'Pantura & Muria',
    name: 'Pantura & Muria',
    subtitle: 'Bahari Karimunjawa, Batik Pesisir & Mata Air Panas Slamet',
    regions: ['Jepara', 'Pekalongan', 'Tegal', 'Kudus'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pantai_tanjung_gelam_Taman_Nasional_Karimunjawa.jpg?width=1000',
    badge: '4 Destinasi',
  },
];

export const REGIONS = [
  { id: 'Banyumas', name: 'Banyumas', corridor: 'Banyumas Raya', tagline: 'Lereng Slamet & Kuliner Ngapak' },
  { id: 'Kebumen', name: 'Kebumen', corridor: 'Banyumas Raya', tagline: 'Geopark Karst & Pantai Selatan' },
  { id: 'Purbalingga', name: 'Purbalingga', corridor: 'Banyumas Raya', tagline: 'Lembah Serang & Agrowisata' },
  { id: 'Cilacap', name: 'Cilacap', corridor: 'Banyumas Raya', tagline: 'Benteng Sejarah & Teluk Penyu' },
  { id: 'Magelang', name: 'Magelang', corridor: 'Kedu & Dieng', tagline: 'Borobudur & Perbukitan Menoreh' },
  { id: 'Wonosobo', name: 'Wonosobo', corridor: 'Kedu & Dieng', tagline: 'Golden Sunrise Sikunir & Telaga' },
  { id: 'Banjarnegara', name: 'Banjarnegara', corridor: 'Kedu & Dieng', tagline: 'Candi Arjuna & Kawah Sikidang' },
  { id: 'Semarang', name: 'Semarang', corridor: 'Semarang & Sekitarnya', tagline: 'Kota Pusaka & Bandungan' },
  { id: 'Surakarta', name: 'Surakarta', corridor: 'Solo Raya', tagline: 'Keraton Jawa & Koridor Budaya' },
  { id: 'Karanganyar', name: 'Karanganyar', corridor: 'Solo Raya', tagline: 'Kebun Teh Kemuning & Lawu' },
  { id: 'Klaten', name: 'Klaten', corridor: 'Solo Raya', tagline: 'Wisata Air Umbul Jernih' },
  { id: 'Jepara', name: 'Jepara', corridor: 'Pantura & Muria', tagline: 'Surga Bahari Karimunjawa' },
  { id: 'Pekalongan', name: 'Pekalongan', corridor: 'Pantura & Muria', tagline: 'Kota Batik Dunia UNESCO' },
  { id: 'Tegal', name: 'Tegal', corridor: 'Pantura & Muria', tagline: 'Pemandian Air Panas Guci' },
  { id: 'Kudus', name: 'Kudus', corridor: 'Pantura & Muria', tagline: 'Menara Akulturasi & Kuliner' },
];

export const DESTINATION_CATEGORIES = [
  'Wisata Alam',
  'Sejarah & Budaya',
  'Edukasi',
  'Buatan',
];

export const CULINARY_TYPES = [
  'Makanan Berat',
  'Jajanan Khas',
  'Minuman',
  'Oleh-Oleh',
];

export const MOOD_CURATIONS = [
  {
    id: 'adem-pegunungan',
    label: 'Adem & Pegunungan',
    subtitle: 'Kabut sejuk, kebun teh, sunrise puncak & curug alami di lereng gunung',
    tag: 'adem-pegunungan',
    icon: 'mountain',
    bentoSpan: 'lg:col-span-3',
    accent: 'from-emerald-500/15 via-teal-500/5 to-transparent text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800/60',
  },
  {
    id: 'sejarah-budaya',
    label: 'Jejak Sejarah & Budaya',
    subtitle: 'Candi megah, keraton hidup, benteng kolonial & kota tua bersejarah',
    tag: 'sejarah-budaya',
    icon: 'landmark',
    bentoSpan: 'lg:col-span-3',
    accent: 'from-amber-500/15 via-orange-500/5 to-transparent text-amber-700 dark:text-amber-300 border-amber-200/70 dark:border-amber-800/60',
  },
  {
    id: 'pantai-pulau',
    label: 'Pesona Pantai & Pulau',
    subtitle: 'Pasir putih, tebing karst & senja pesisir',
    tag: 'pantai-pulau',
    icon: 'waves',
    bentoSpan: 'lg:col-span-2',
    accent: 'from-teal-500/15 via-emerald-500/5 to-transparent text-teal-700 dark:text-teal-300 border-teal-200/70 dark:border-teal-800/60',
  },
  {
    id: 'ramah-keluarga',
    label: 'Ramah Keluarga',
    subtitle: 'Akses mudah, aman & edukatif untuk semua usia',
    tag: 'ramah-keluarga',
    icon: 'users',
    bentoSpan: 'lg:col-span-2',
    accent: 'from-emerald-500/15 via-amber-500/5 to-transparent text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800/60',
  },
  {
    id: 'malam-kuliner',
    label: 'Wisata Malam & Kuliner',
    subtitle: 'Lampu kota pusaka, koridor seni & kuliner',
    tag: 'malam-kuliner',
    icon: 'utensils',
    bentoSpan: 'lg:col-span-2',
    accent: 'from-rose-500/15 via-pink-500/5 to-transparent text-rose-700 dark:text-rose-300 border-rose-200/70 dark:border-rose-800/60',
  },
];

export const FACILITY_META = {
  parkir: { label: 'Area Parkir', icon: 'parking' },
  mushola: { label: 'Mushola', icon: 'moon-star' },
  toilet: { label: 'Toilet Bersih', icon: 'bath' },
  spot_foto: { label: 'Spot Foto', icon: 'camera' },
  akses_difabel: { label: 'Akses Difabel', icon: 'accessibility' },
};

export const MANUAL_ORIGINS = [
  { id: 'simpang-lima-semarang', label: 'Simpang Lima Semarang', region: 'Semarang', lat: -6.9904, lng: 110.4229 },
  { id: 'stasiun-purwokerto', label: 'Stasiun Purwokerto (Banyumas)', region: 'Banyumas', lat: -7.4192, lng: 109.2221 },
  { id: 'stasiun-solo-balapan', label: 'Stasiun Solo Balapan (Surakarta)', region: 'Surakarta', lat: -7.5567, lng: 110.8213 },
  { id: 'alun-alun-magelang', label: 'Alun-Alun Kota Magelang', region: 'Magelang', lat: -7.4706, lng: 110.2178 },
  { id: 'alun-alun-wonosobo', label: 'Alun-Alun Wonosobo', region: 'Wonosobo', lat: -7.3614, lng: 109.9001 },
  { id: 'alun-alun-kebumen', label: 'Alun-Alun Kebumen', region: 'Kebumen', lat: -7.6697, lng: 109.6519 },
  { id: 'alun-alun-cilacap', label: 'Alun-Alun Cilacap', region: 'Cilacap', lat: -7.7277, lng: 109.0085 },
  { id: 'pelabuhan-kartini-jepara', label: 'Pelabuhan Kartini Jepara', region: 'Jepara', lat: -6.5882, lng: 110.6431 },
  { id: 'alun-alun-karanganyar', label: 'Alun-Alun Karanganyar', region: 'Karanganyar', lat: -7.5961, lng: 110.9508 },
  { id: 'alun-alun-klaten', label: 'Alun-Alun Klaten', region: 'Klaten', lat: -7.7058, lng: 110.6012 },
  { id: 'alun-alun-tegal', label: 'Alun-Alun Kota Tegal', region: 'Tegal', lat: -6.8675, lng: 109.1376 },
  { id: 'alun-alun-pekalongan', label: 'Alun-Alun Pekalongan', region: 'Pekalongan', lat: -6.8899, lng: 109.6746 },
];
