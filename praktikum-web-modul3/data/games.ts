// data/games.ts

export interface SystemRequirements {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
}

export interface Game {
  id: string;
  title: string;
  tagline: string;
  developer: string;
  publisher: string;
  releaseDate: string;
  price: number; // in IDR
  originalPrice: number; // before discount
  discountPercent: number;
  ratingScore: number; // 0 - 100
  ratingSentiment: string;
  totalReviews: number;
  genres: string[];
  tags: string[];
  platforms: ("windows" | "mac" | "steamdeck")[];
  headerImage: string;
  coverImage: string;
  screenshots: string[];
  shortDescription: string;
  aboutTheGame: string[];
  features: string[];
  systemRequirements: {
    minimum: SystemRequirements;
    recommended: SystemRequirements;
  };
}

export const games: Game[] = [
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077: Phantom Liberty",
    tagline: "Sebuah RPG aksi-petualangan berlatar masa depan distopia Night City.",
    developer: "CD PROJEKT RED",
    publisher: "CD PROJEKT RED",
    releaseDate: "26 Sep 2023",
    price: 349999,
    originalPrice: 699999,
    discountPercent: 50,
    ratingScore: 92,
    ratingSentiment: "Sangat Positif",
    totalReviews: 684200,
    genres: ["RPG", "Aksi", "Dunia Terbuka"],
    tags: ["Cyberpunk", "Cerita Mendalam", "Futuristik", "Pilihan Bermakna", "FPS"],
    platforms: ["windows", "steamdeck"],
    headerImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80",
    ],
    shortDescription:
      "Phantom Liberty adalah ekspansi petualangan mata-mata bertempo tinggi untuk RPG aksi dunia terbuka Cyberpunk 2077. Selidiki konspirasi politik berbahaya di distrik Dogtown.",
    aboutTheGame: [
      "Masuki peran V, seorang tentara bayaran sibernetik, dan selami dunia spionase dan intrik demi menyelamatkan Presiden New USA.",
      "Jelajahi Dogtown, kota di dalam kota yang diperintah oleh milisi bersenjata keras dengan ekonomi pasar gelap yang subur.",
      "Buka pohon keahlian Relic yang serba baru dan gunakan senjata, sibernetika, serta kendaraan mutakhir untuk menuntaskan misi impossible.",
    ],
    features: [
      "Penuh Suara & Terjemahan",
      "Dukungan Penuh Pengontrol Game",
      "Pencapaian Steam (Steam Achievements)",
      "Steam Cloud Sync",
      "Ray Tracing Overdrive Mode",
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "Core i7-6700 atau Ryzen 5 1600",
        memory: "12 GB RAM",
        graphics: "GeForce GTX 1060 6GB atau Radeon RX 580 8GB",
        storage: "70 GB SSD tersedia",
      },
      recommended: {
        os: "Windows 11 64-bit",
        processor: "Core i7-12700 atau Ryzen 7 7800X3D",
        memory: "16 GB RAM",
        graphics: "GeForce RTX 3080 atau Radeon RX 6800 XT",
        storage: "70 GB NVMe SSD tersedia",
      },
    },
  },
  {
    id: "elden-ring",
    title: "ELDEN RING: Shadow of the Erdtree",
    tagline: "Jelajahi Negeri Bayangan dan singkap misteri Miquella yang tersembunyi.",
    developer: "FromSoftware Inc.",
    publisher: "Bandai Namco Entertainment",
    releaseDate: "21 Jun 2024",
    price: 599000,
    originalPrice: 599000,
    discountPercent: 0,
    ratingScore: 94,
    ratingSentiment: "Sangat Positif",
    totalReviews: 812900,
    genres: ["RPG", "Jiwa / Souls-like", "Fantasi Gelap"],
    tags: ["Souls-like", "Dunia Terbuka", "Tantangan Tinggi", "Atmosferik", "Multiplayer"],
    platforms: ["windows", "steamdeck"],
    headerImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80",
    ],
    shortDescription:
      "Dipandu oleh Empyrean Miquella, pemain dipanggil ke Negeri Bayangan, tempat suci yang terhapus dari sejarah Erdtree, sarat bahaya dan rahasia kuno.",
    aboutTheGame: [
      "Ekspansi resmi mahakarya peraih Game of the Year dari Hidetaka Miyazaki dan George R. R. Martin.",
      "Kuasai puluhan jenis senjata baru, sihir, abu perang, dan perlengkapan zirah misterius untuk mengalahkan bos legendaris.",
      "Pengalaman eksplorasi vertikal luar biasa dengan labirin bawah tanah dan benteng megah yang saling terhubung.",
    ],
    features: [
      "Pemain Tunggal & Koperasi Online (PvP / PvE)",
      "Dukungan Penuh Pengontrol Game",
      "Kartu Koleksi Steam",
      "Steam Cloud Sync",
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "INTEL CORE I5-8400 atau AMD RYZEN 3 3300X",
        memory: "12 GB RAM",
        graphics: "NVIDIA GEFORCE GTX 1060 3 GB atau AMD RADEON RX 580 4 GB",
        storage: "60 GB ruang tersedia",
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        processor: "INTEL CORE I7-8700K atau AMD RYZEN 5 3600X",
        memory: "16 GB RAM",
        graphics: "NVIDIA GEFORCE GTX 1070 8 GB atau AMD RADEON RX VEGA 56 8 GB",
        storage: "60 GB SSD tersedia",
      },
    },
  },
  {
    id: "black-myth-wukong",
    title: "Black Myth: Wukong",
    tagline: "Game aksi RPG legendaris berakar dari mitologi klasik Tiongkok 'Journey to the West'.",
    developer: "Game Science",
    publisher: "Game Science",
    releaseDate: "20 Agu 2024",
    price: 489999,
    originalPrice: 699999,
    discountPercent: 30,
    ratingScore: 96,
    ratingSentiment: "Luar Biasa Positif",
    totalReviews: 940000,
    genres: ["Aksi", "RPG", "Mitologi"],
    tags: ["Mitologi Kera Sakti", "Visual Memukau", "Aksi Cepat", "Seni Bela Diri"],
    platforms: ["windows", "steamdeck"],
    headerImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    ],
    shortDescription:
      "Berperan sebagai Sang Takdir (Destined One), berkelana menjelajahi dunia mitos penuh keajaiban untuk mengungkap kebenaran yang tertutup selubung masa lalu.",
    aboutTheGame: [
      "Gunakan tongkat ajaib Ruyi Jingu Bang dengan beragam kuda-kuda bertarung yang dinamis.",
      "Kuasai 72 jurus transformasi Sun Wukong untuk meniru wujud musuh dan memanfaatkan kekuatan elemental mereka.",
      "Visual memukau ditenagai Unreal Engine 5 dengan detail lingkungan nan fotorealistis.",
    ],
    features: [
      "Grafis Unreal Engine 5 Penuh",
      "Dukungan Penuh Pengontrol Xbox & DualSense",
      "Steam Achievements",
      "Steam Family Sharing",
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "Core i5-8400 atau Ryzen 5 1600",
        memory: "16 GB RAM",
        graphics: "GeForce GTX 1060 6GB atau Radeon RX 580 8GB",
        storage: "130 GB SSD tersedia",
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        processor: "Core i7-9700 atau Ryzen 5 5500",
        memory: "16 GB RAM",
        graphics: "GeForce RTX 2060 atau Radeon RX 5700 XT",
        storage: "130 GB NVMe SSD tersedia",
      },
    },
  },
  {
    id: "helldivers-2",
    title: "HELLDIVERS™ 2",
    tagline: "Garis pertahanan terakhir galaksi. Bergabunglah dengan Helldivers demi kebebasan!",
    developer: "Arrowhead Game Studios",
    publisher: "PlayStation Publishing LLC",
    releaseDate: "8 Feb 2024",
    price: 579000,
    originalPrice: 579000,
    discountPercent: 0,
    ratingScore: 89,
    ratingSentiment: "Sangat Positif",
    totalReviews: 421000,
    genres: ["Aksi", "Penembak Koperasi", "Fiksi Ilmiah"],
    tags: ["Co-op 4 Pemain", "Shooter Taktis", "PvE", "Chaos", "Lucu"],
    platforms: ["windows", "steamdeck"],
    headerImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80",
    ],
    shortDescription:
      "Penembak regu orang ketiga serba cepat yang menuntut kerja sama erat. Terjunlah ke planet berbahaya untuk membasmi kawanan serangga Terminid dan Automaton.",
    aboutTheGame: [
      "Bekerja sama dalam skuad beranggotakan 4 pemain dengan daya tembak luar biasa dan stratagem dahsyat.",
      "Panggil serangan udara orbital, turret otomatis, serta pasokan senjata canggih secara real-time.",
      "Perang galaksi yang dipengaruhi secara langsung oleh kemenangan komunitas global setiap pekannya.",
    ],
    features: [
      "Ko-op Daring Lintas Platform (Crossplay)",
      "Suara Spasial 3D Imersif",
      "Steam Achievements",
      "Anti-Cheat Tingkat Kernel Terverifikasi",
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i7-4790K atau AMD Ryzen 5 1500X",
        memory: "8 GB RAM",
        graphics: "NVIDIA GeForce GTX 1050 Ti atau AMD Radeon RX 470",
        storage: "100 GB ruang penyimpanan",
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        processor: "Intel Core i7-9700K atau AMD Ryzen 7 3700X",
        memory: "16 GB RAM",
        graphics: "NVIDIA GeForce RTX 2060 atau AMD Radeon RX 6600XT",
        storage: "100 GB SSD",
      },
    },
  },
  {
    id: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    tagline: "Kisah epik tentang kehormatan dan kesetiaan di ambang fajar era modern Amerika.",
    developer: "Rockstar Games",
    publisher: "Rockstar Games",
    releaseDate: "5 Des 2019",
    price: 211200,
    originalPrice: 640000,
    discountPercent: 67,
    ratingScore: 97,
    ratingSentiment: "Luar Biasa Positif",
    totalReviews: 610000,
    genres: ["Aksi", "Petualangan", "Dunia Terbuka"],
    tags: ["Koboi / Western", "Naratif Mendalam", "Karakter Kuat", "Grafis Realistis"],
    platforms: ["windows", "steamdeck"],
    headerImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    ],
    shortDescription:
      "Amerika, 1899. Arthur Morgan dan geng Van der Linde adalah buronan yang harus merampok, mencuri, dan berjuang melintasi jantung daratan Amerika yang kasar demi bertahan hidup.",
    aboutTheGame: [
      "Dunia terbuka terinci dengan ekosistem liar, cuaca dinamis, dan ratusan NPC dengan rutinitas unik.",
      "Sistem Kehormatan (Honor System) yang membentuk respon dunia luar dan akhir nasib Arthur Morgan.",
      "Termasuk akses penuh ke Red Dead Online dengan beragam profesi koboi perintis.",
    ],
    features: [
      "Resolusi 4K & Dukungan HDR",
      "Dukungan Monitor Ultrawide",
      "Steam Trading Cards",
      "Steam Cloud",
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i5-2500K atau AMD FX-6300",
        memory: "8 GB RAM",
        graphics: "Nvidia GeForce GTX 770 2GB atau AMD Radeon R9 280 3GB",
        storage: "150 GB ruang tersedia",
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        processor: "Intel Core i7-4770K atau AMD Ryzen 5 1500X",
        memory: "12 GB RAM",
        graphics: "Nvidia GeForce GTX 1060 6GB atau AMD Radeon RX 480 4GB",
        storage: "150 GB SSD",
      },
    },
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    tagline: "Kumpulkan kelompokmu dan kembali ke Forgotten Realms dalam RPG generasi baru.",
    developer: "Larian Studios",
    publisher: "Larian Studios",
    releaseDate: "3 Agu 2023",
    price: 489999,
    originalPrice: 699999,
    discountPercent: 30,
    ratingScore: 98,
    ratingSentiment: "Luar Biasa Positif",
    totalReviews: 720000,
    genres: ["RPG", "Strategi Giliran", "D&D"],
    tags: ["Pilihan & Konsekuensi", "Multiplayer Co-op", "Fantasi Kaya", "Game of the Year"],
    platforms: ["windows", "mac", "steamdeck"],
    headerImage: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80",
    ],
    shortDescription:
      "Kekuatan misterius terbangun di dalam dirimu dari larva Mind Flayer yang ditanam di otakmu. Tolak godaan kegelapan, atau peluk kekuatan jahat tersebut.",
    aboutTheGame: [
      "Pemenang penghargaan Game of the Year 2023 dengan kebebasan bercerita hampir tanpa batas.",
      "Lebih dari 170 jam sinematik dan variasi cerita berdasarkan ras, kelas, serta dialog pilihan pemain.",
      "Pertarungan taktis mendalam berbasis aturan Dungeons & Dragons edisi ke-5.",
    ],
    features: [
      "Ko-op Layar Terbagi (Split-screen) & Daring",
      "Dukungan Penuh Mac Apple Silicon (M1/M2/M3)",
      "Steam Cloud & Sinkronisasi Silang Platform",
      "Dukungan Modifikasi Steam Workshop",
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit / macOS 12.0+",
        processor: "Intel I5 4690 atau AMD FX 8350 / Apple M1",
        memory: "8 GB RAM",
        graphics: "Nvidia GTX 970 atau RX 480 (4GB+ VRAM)",
        storage: "150 GB ruang tersedia",
      },
      recommended: {
        os: "Windows 10/11 64-bit / macOS 14.0+",
        processor: "Intel i7 8700K atau AMD r5 3600 / Apple M2 Pro",
        memory: "16 GB RAM",
        graphics: "Nvidia 2060 Super atau RX 5700 XT (8GB+ VRAM)",
        storage: "150 GB SSD",
      },
    },
  },
  {
    id: "hollow-knight-silksong",
    title: "Hollow Knight: Silksong",
    tagline: "Naiki puncak kerajaan terkutuk yang dikuasai sutra dan lagu.",
    developer: "Team Cherry",
    publisher: "Team Cherry",
    releaseDate: "Segera Datang",
    price: 199000,
    originalPrice: 199000,
    discountPercent: 0,
    ratingScore: 99,
    ratingSentiment: "Paling Dinantikan",
    totalReviews: 245000,
    genres: ["Metroidvania", "Aksi Platformer", "Indie"],
    tags: ["Indie", "Metroidvania", "Animasi Tangan 2D", "Soundtrack Epik"],
    platforms: ["windows", "mac", "steamdeck"],
    headerImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1200&q=80",
    ],
    shortDescription:
      "Kendalikan Hornet, putri pelindung Hallownest yang lincah, berpetualang menembus kerajaan baru yang luas dan misterius.",
    aboutTheGame: [
      "Sekuel resmi dari petualangan aksi berkecepatan tinggi Hollow Knight karya Team Cherry.",
      "Lebih dari 165 musuh baru dan puluhan bos tangguh menantimu di setiap bioma unik.",
      "Kuasai rangkaian jurus akrobatik baru dan buat alat-alat perang mematikan dari sutra kepompong.",
    ],
    features: [
      "Visual 2D Tradisional Digambar Tangan",
      "Skor Orkestra Epik dari Christopher Larkin",
      "Dukungan Pengontrol Penuh",
      "Steam Deck Verified Sejak Hari Pertama",
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit / macOS 11+",
        processor: "Intel Core 2 Duo E5200",
        memory: "4 GB RAM",
        graphics: "GeForce 9800GTX+ (1GB)",
        storage: "9 GB ruang tersedia",
      },
      recommended: {
        os: "Windows 10/11 64-bit / macOS 13+",
        processor: "Intel Core i5",
        memory: "8 GB RAM",
        graphics: "GeForce GTX 560",
        storage: "9 GB SSD",
      },
    },
  },
  {
    id: "monster-hunter-wilds",
    title: "Monster Hunter Wilds",
    tagline: "Kekuatan alam yang ganas dan ekosistem dinamis dalam perburuan tanpa henti.",
    developer: "CAPCOM Co., Ltd.",
    publisher: "CAPCOM Co., Ltd.",
    releaseDate: "28 Feb 2025",
    price: 849000,
    originalPrice: 849000,
    discountPercent: 0,
    ratingScore: 91,
    ratingSentiment: "Sangat Positif",
    totalReviews: 310500,
    genres: ["Aksi", "RPG", "Koperasi Multiplayer"],
    tags: ["Berburu Monster", "Dunia Terbuka", "Multiplayer", "Kustomisasi Senjata"],
    platforms: ["windows", "steamdeck"],
    headerImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1200&q=80",
    ],
    shortDescription:
      "Ekosistem yang hidup dan bertransisi secara mulus antara masa kelimpahan dan masa badai ekstrem. Rasakan evolusi perburuan monster terhebat.",
    aboutTheGame: [
      "Tunggangi Seikret, tunggangan setia berkaki dua yang memungkinkanmu beralih antara dua senjata saat berburu.",
      "Kondisi cuaca drastis seperti badai pasir guntur yang memicu kemunculan monster apex mematikan.",
      "Sistem 'Focus Mode' inovatif untuk membidik bagian tubuh monster yang terluka secara presisi.",
    ],
    features: [
      "Multiplayer Online Lintas Platform Penuh",
      "Dukungan DLSS 3 & Frame Generation",
      "Steam Cloud Sync",
      "Audio Spasial Dolby Atmos",
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 (64-bit)",
        processor: "Intel Core i5-10600 atau AMD Ryzen 5 3600",
        memory: "16 GB RAM",
        graphics: "NVIDIA GeForce GTX 1660 Super atau AMD Radeon RX 5600 XT",
        storage: "140 GB SSD",
      },
      recommended: {
        os: "Windows 11 (64-bit)",
        processor: "Intel Core i7-11700 atau AMD Ryzen 7 5700X",
        memory: "16 GB RAM",
        graphics: "NVIDIA GeForce RTX 4060 Ti atau AMD Radeon RX 7700 XT",
        storage: "140 GB NVMe SSD",
      },
    },
  },
];

export function getAllGames(): Game[] {
  return games;
}

export function getGameById(id: string): Game | undefined {
  return games.find((game) => game.id === id);
}

export function getSpecialOfferGames(): Game[] {
  return games.filter((game) => game.discountPercent > 0);
}

export function getFeaturedGames(): Game[] {
  return games.slice(0, 4);
}

export function formatRupiah(amount: number): string {
  if (amount === 0) return "Gratis Dimainkan";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
