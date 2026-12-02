const wm = (file) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=900`;

export const AGENCIES = [
  {
    id: 'ag-dieng-heritage',
    name: 'Dieng Heritage Tour & Transport',
    region: 'Wonosobo',
    verified: 'ASITA Jateng • TDUP #3307-2024',
    rating: 4.9,
    reviewCount: 412,
    whatsapp: '6281234560101',
    email: 'halo@diengheritage.id',
    address: 'Jl. Dieng KM 2, Wonosobo, Jawa Tengah',
    coordinates: { lat: -7.3452, lng: 109.9012 },
    description:
      'Operator lokal berlisensi resmi yang berfokus pada ekspedisi sunrise Dataran Tinggi Dieng, wisata budaya Wonosobo, serta armada SUV khusus tanjakan pegunungan.',
  },
  {
    id: 'ag-borobudur-nusantara',
    name: 'Borobudur Nusantara Travel',
    region: 'Magelang',
    verified: 'ASITA Jateng • NIB #9120-4481',
    rating: 4.8,
    reviewCount: 538,
    whatsapp: '6281234560202',
    email: 'reservasi@borobudurnusantara.id',
    address: 'Jl. Balaputradewa No. 18, Borobudur, Magelang',
    coordinates: { lat: -7.6061, lng: 110.2098 },
    description:
      'Spesialis paket wisata sejarah Magelang–Jogja–Solo, VW Safari pedesaan Menoreh, dan tur sunrise Punthuk Setumbu dengan pemandu tersertifikasi HPI.',
  },
  {
    id: 'ag-semarang-pesona',
    name: 'Pesona Pantura & Bahari Tour',
    region: 'Semarang',
    verified: 'ASTINDO • Izin Biro #3374-882',
    rating: 4.8,
    reviewCount: 365,
    whatsapp: '6281234560303',
    email: 'booking@pesonapantura.id',
    address: 'Jl. Pemuda No. 142, Semarang Tengah',
    coordinates: { lat: -6.9802, lng: 110.4152 },
    description:
      'Biro perjalanan lengkap di Ibu Kota Jawa Tengah yang melayani city tour Kota Lama, wisata pegunungan Bandungan, hingga paket penyeberangan Karimunjawa.',
  },
  {
    id: 'ag-banyumas-eksplor',
    name: 'Satria Slamet Adventure',
    region: 'Banyumas',
    verified: 'HPI Jateng • TDUP #3302-119',
    rating: 4.7,
    reviewCount: 289,
    whatsapp: '6281234560404',
    email: 'trip@satriaslamet.id',
    address: 'Jl. Prof. Dr. HR Bunyamin No. 45, Purwokerto Utara',
    coordinates: { lat: -7.4021, lng: 109.2452 },
    description:
      'Penyedia tur alam Banyumas Raya: Baturraden, curug tersembunyi di kaki Gunung Slamet, wisata kuliner Ngapak, serta tur rombongan keluarga dan kantor.',
  },
  {
    id: 'ag-solo-lawu-trip',
    name: 'Bengawan Heritage & Lawu Tour',
    region: 'Surakarta',
    verified: 'ASITA Solo • TDUP #3372-509',
    rating: 4.9,
    reviewCount: 478,
    whatsapp: '6281234560505',
    email: 'cs@bengawanheritage.id',
    address: 'Jl. Slamet Riyadi No. 280, Laweyan, Surakarta',
    coordinates: { lat: -7.5683, lng: 110.8087 },
    description:
      'Kurator perjalanan budaya Keraton Surakarta, kampung batik Laweyan, dan jelajah dataran tinggi Tawangmangu–Karanganyar dengan kendaraan nyaman.',
  },
];

export const PACKAGES = [
  {
    id: 'pkg-dieng-golden-2h1m',
    agencyId: 'ag-dieng-heritage',
    title: 'Eksplorasi Golden Sunrise Dieng & Candi Arjuna',
    duration: '2H1M',
    pricePerPax: 685000,
    minPax: 2,
    rating: 4.9,
    isBestSeller: true,
    destinationIds: ['dest-candi-arjuna', 'dest-bukit-sikunir', 'dest-kawah-sikidang', 'dest-telaga-warna'],
    routeSummary: 'Wonosobo Kota → Bukit Sikunir → Telaga Warna → Candi Arjuna → Kawah Sikidang',
    image: wm('Bukit_Sikunir_Dieng_Plateau.jpg'),
    itinerary: [
      {
        day: 'Hari 1 — Tiba di Wonosobo & Kompleks Candi Arjuna',
        activities: [
          '09.00 WIB: Penjemputan di Wonosobo / Terminal Mendolo',
          '11.00 WIB: Eksplorasi Kompleks Candi Arjuna & Telaga Warna',
          '15.30 WIB: Check-in homestay hangat & mencicipi Carica Dieng',
        ],
      },
      {
        day: 'Hari 2 — Golden Sunrise Bukit Sikunir & Kuliner Mie Ongklok',
        activities: [
          '03.30 WIB: Pendakian ringan menuju puncak Bukit Sikunir',
          '05.30 WIB: Menikmati Golden Sunrise & lautan awan',
          '09.00 WIB: Sarapan khas Dieng, Kawah Sikidang, lalu kembali ke Wonosobo',
        ],
      },
    ],
    includes: [
      'Transportasi AC PP + BBM & driver berpengalaman',
      '1 malam homestay air hangat di Dieng',
      'Tiket masuk seluruh objek wisata sesuai rute',
      'Pemandu lokal & dokumentasi foto',
    ],
    excludes: [
      'Transportasi asal menuju Wonosobo',
      'Makan siang & makan malam di luar jadwal',
      'Pengeluaran pribadi dan oleh-oleh',
    ],
  },
  {
    id: 'pkg-borobudur-menoreh-1d',
    agencyId: 'ag-borobudur-nusantara',
    title: 'Open Trip Sunrise Punthuk Setumbu & Candi Borobudur',
    duration: 'Open Trip 1 Hari',
    pricePerPax: 375000,
    minPax: 1,
    rating: 4.9,
    isBestSeller: true,
    destinationIds: ['dest-borobudur', 'dest-punthuk-setumbu', 'dest-nepal-van-java'],
    routeSummary: 'Punthuk Setumbu → Candi Borobudur → Nepal van Java Kaliangkrik',
    image: wm('Borobudur_Temple.jpg'),
    itinerary: [
      {
        day: 'Hari 1 — Sunrise Menoreh hingga Lereng Sumbing',
        activities: [
          '04.15 WIB: Meeting point Magelang / area Borobudur menuju Punthuk Setumbu',
          '07.30 WIB: Wisata sejarah di Candi Borobudur bersama pemandu lokal',
          '12.30 WIB: Lanjut menuju Nepal van Java (Dusun Butuh) Kaliangkrik',
          '16.30 WIB: Kembali ke titik kumpul awal',
        ],
      },
    ],
    includes: [
      'Kendaraan nyaman + BBM & parkir resmi',
      'Tiket masuk Punthuk Setumbu, pelataran Borobudur, & Dusun Butuh',
      'Air mineral & snack pagi',
      'Pemandu wisata berlisensi',
    ],
    excludes: [
      'Tiket naik struktur atas Candi Borobudur (opsional)',
      'Jasa ojek lokal di Nepal van Java',
      'Makan siang pribadi',
    ],
  },
  {
    id: 'pkg-karimunjawa-3h2m',
    agencyId: 'ag-semarang-pesona',
    title: 'Karimunjawa Hopping Island & Snorkeling Bahari',
    duration: '3H2M',
    pricePerPax: 1450000,
    minPax: 2,
    rating: 4.9,
    isBestSeller: true,
    destinationIds: ['dest-karimunjawa'],
    routeSummary: 'Pelabuhan Kartini Jepara → Pulau Menjangan → Tanjung Gelam',
    image: wm('Pantai_tanjung_gelam_Taman_Nasional_Karimunjawa.jpg'),
    itinerary: [
      {
        day: 'Hari 1 — Penyeberangan Jepara & Sunset Pantai Tanjung Gelam',
        activities: [
          '08.00 WIB: Check-in di Pelabuhan Kartini Jepara (Express Bahari)',
          '12.00 WIB: Tiba di Karimunjawa, check-in penginapan',
          '16.00 WIB: Menikmati sunset di Pantai Tanjung Gelam',
        ],
      },
      {
        day: 'Hari 2 — Full Day Hopping Island & BBQ Ikan Laut',
        activities: [
          '08.30 WIB: Berangkat kapal wisata ke Pulau Menjangan Kecil & Spot Nemo',
          '12.30 WIB: Makan siang BBQ ikan segar di tepi pantai pulau pasir',
          '15.30 WIB: Snorkeling Gosong Cemara & kembali ke dermaga utama',
        ],
      },
      {
        day: 'Hari 3 — Bukit Love & Kembali ke Jepara',
        activities: [
          '08.00 WIB: Kunjungan Bukit Love Karimunjawa & belanja oleh-oleh',
          '11.00 WIB: Penyeberangan pulang menuju Pelabuhan Kartini Jepara',
        ],
      },
    ],
    includes: [
      'Tiket kapal cepat PP Jepara–Karimunjawa',
      '2 malam hotel/homestay AC + sarapan',
      'Kapal wisata, alat snorkeling, pelampung, & kamera underwater',
      'Makan siang BBQ pulau & tiket Taman Nasional',
    ],
    excludes: [
      'Transportasi menuju Pelabuhan Kartini Jepara',
      'Makan malam (tersedia wisata kuliner Alun-Alun Karimunjawa)',
    ],
  },
  {
    id: 'pkg-semarang-heritage-1d',
    agencyId: 'ag-semarang-pesona',
    title: 'Semarang Heritage Trail & Bandungan Highland',
    duration: 'Open Trip 1 Hari',
    pricePerPax: 310000,
    minPax: 2,
    rating: 4.8,
    isBestSeller: false,
    destinationIds: ['dest-kota-lama', 'dest-lawang-sewu', 'dest-sam-poo-kong', 'dest-gedong-songo', 'dest-dusun-semilir'],
    routeSummary: 'Lawang Sewu → Sam Poo Kong → Kota Lama → Gedong Songo → Dusun Semilir',
    image: wm('Kota_Lama_Semarang.jpg'),
    itinerary: [
      {
        day: 'Hari 1 — Sejarah Kota Semarang hingga Pegunungan Ungaran',
        activities: [
          '08.00 WIB: Penjemputan Stasiun Tawang / Simpang Lima',
          '08.30 WIB: Tur sejarah Lawang Sewu & mencicipi Lumpia Gang Lombok',
          '12.30 WIB: Perjalanan menuju Bandungan & eksplorasi Candi Gedong Songo',
          '17.00 WIB: Kembali ke Kota Lama untuk foto senja & kuliner malam',
        ],
      },
    ],
    includes: [
      'Armada HiAce / MPV AC + BBM & tol',
      'Tiket masuk Lawang Sewu & Candi Gedong Songo',
      '1x paket camilan Lumpia Semarang',
    ],
    excludes: [
      'Sewa kuda di Gedong Songo',
      'Makan siang & belanja oleh-oleh Bandeng Presto',
    ],
  },
  {
    id: 'pkg-banyumas-curug-1d',
    agencyId: 'ag-banyumas-eksplor',
    title: 'Jelajah Curug & Kuliner Ngapak Baturraden',
    duration: 'Open Trip 1 Hari',
    pricePerPax: 245000,
    minPax: 2,
    rating: 4.7,
    isBestSeller: false,
    destinationIds: ['dest-baturraden', 'dest-limpakuwus', 'dest-curug-jenggala', 'dest-curug-kanesia'],
    routeSummary: 'Stasiun Purwokerto → Hutan Pinus Limpakuwus → Baturraden → Curug Jenggala',
    image: wm('Lokawisata_Baturraden.jpg'),
    itinerary: [
      {
        day: 'Hari 1 — Eksplorasi Kaki Gunung Slamet',
        activities: [
          '07.30 WIB: Penjemputan Stasiun Purwokerto & sarapan Soto Sokaraja',
          '09.30 WIB: Trekking hutan pinus menuju Curug Cipendok',
          '13.00 WIB: Wisata keluarga di Lokawisata Baturraden & Curug Telu',
          '16.30 WIB: Belanja Tempe Mendoan Sawangan sebelum kembali ke stasiun',
        ],
      },
    ],
    includes: [
      'Transportasi lokal AC + driver ramah lokal',
      'Tiket masuk seluruh curug & Lokawisata Baturraden',
      '1 porsi Mendoan hangat & teh poci',
    ],
    excludes: [
      'Tiket kereta menuju Purwokerto',
      'Makan siang pribadi',
    ],
  },
  {
    id: 'pkg-solo-lawu-2h1m',
    agencyId: 'ag-solo-lawu-trip',
    title: 'Royal Solo Culture & Lereng Lawu Karanganyar',
    duration: '2H1M',
    pricePerPax: 790000,
    minPax: 2,
    rating: 4.9,
    isBestSeller: true,
    destinationIds: ['dest-keraton-surakarta', 'dest-pura-mangkunegaran', 'dest-ngarsopuro-triwindu', 'dest-grojogan-sewu', 'dest-candi-cetho', 'dest-kemuning-sky-hills'],
    routeSummary: 'Keraton Solo → Pura Mangkunegaran → Kemuning Sky Hills → Candi Cetho → Grojogan Sewu',
    image: wm('Candi_Cetho,_karanganyar_jawa_tengah.jpg'),
    itinerary: [
      {
        day: 'Hari 1 — Jejak Mataram di Kota Solo',
        activities: [
          '09.00 WIB: Penjemputan Stasiun Solo Balapan',
          '09.30 WIB: Tur budaya Keraton Kasunanan & Pura Mangkunegaran',
          '18.30 WIB: Makan malam Nasi Liwet Wongso Lemu & istirahat hotel',
        ],
      },
      {
        day: 'Hari 2 — Kebun Teh Kemuning, Candi Cetho & Tawangmangu',
        activities: [
          '08.00 WIB: Perjalanan mendaki lereng Gunung Lawu menuju Candi Cetho',
          '11.30 WIB: Menikmati Air Terjun Grojogan Sewu Tawangmangu',
          '16.00 WIB: Pengantaran kembali ke Kota Solo',
        ],
      },
    ],
    includes: [
      'Mobil wisata AC + BBM & driver',
      '1 malam hotel bintang 3 di pusat Kota Solo',
      'Tiket masuk seluruh keraton & wisata Karanganyar',
      'Pemandu budaya bersertifikat',
    ],
    excludes: [
      'Tiket KA / pesawat ke Solo',
      'Makan siang & pengeluaran pribadi',
    ],
  },
];
