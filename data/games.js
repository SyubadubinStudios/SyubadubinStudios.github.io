const RAW = (repo, path) =>
  `https://raw.githubusercontent.com/SyubadubinStudios/${repo}/main/${path}`;

const REPO = (repo) => `https://github.com/SyubadubinStudios/${repo}`;
const RELEASE = (repo, isPreview = false) =>
  isPreview
    ? `https://github.com/SyubadubinStudios/${repo}/releases`
    : `https://github.com/SyubadubinStudios/${repo}/releases/latest`;

export const GAMES = [
  {
    id: 'nge-gembel',
    repo: 'NgeGembel',
    title: 'Nge-Gembel',
    version: 'v1.1.0',
    featured: true,
    bentoSize: 'wide',
    categories: ['openworld-3d', 'strategy-sim'],
    platforms: ['Windows', 'Linux', 'macOS', 'Android'],
    accent: '#14b8a6',
    creators: 'Ariana Mischa Fadhila & Raihanna Feyza Jasmine',
    repoUrl: REPO('NgeGembel'),
    releaseUrl: RELEASE('NgeGembel'),
    cover: {
      id: RAW('NgeGembel', 'docs/marketing/banner-launch.png'),
      en: RAW('NgeGembel', 'docs/marketing/banner-launch.png')
    },
    gallery: [
      {
        url: RAW('NgeGembel', 'docs/marketing/banner-launch.png'),
        caption: { id: 'Key art peluncuran Nge-Gembel bersama Kucing Oyen dan Vespa klasik', en: 'Nge-Gembel launch key art featuring Oyen the cat and the classic Vespa' }
      },
      {
        url: RAW('NgeGembel', 'docs/screenshots/menu.jpg'),
        caption: { id: 'Pagi cerah di Kampung Senggol — menu utama 3D real-time', en: 'Sunlit Kampung Senggol — real-time 3D main menu' }
      },
      {
        url: RAW('NgeGembel', 'docs/screenshots/game.jpg'),
        caption: { id: 'Ujang menyusuri gang Kampung Senggol menuju Warung Bu Yati', en: 'Ujang explores the main alley past Warung Bu Yati' }
      },
      {
        url: RAW('NgeGembel', 'docs/screenshots/vespa.jpg'),
        caption: { id: 'Mengendarai Vespa klasik metalik keliling enam kawasan', en: 'Riding the glossy metallic classic Vespa across six districts' }
      },
      {
        url: RAW('NgeGembel', 'docs/screenshots/kampung-nelayan.jpg'),
        caption: { id: 'Kampung Nelayan dengan Perahu Jukung dan shader air laut Fresnel', en: 'Kampung Nelayan with traditional Perahu Jukung boats and Fresnel water' }
      },
      {
        url: RAW('NgeGembel', 'docs/screenshots/malam-kampung.jpg'),
        caption: { id: 'Malam Kampung Senggol dengan bloom lampu hangat dan langit berbintang', en: 'Kampung Senggol at night with warm blooming lights and starry skies' }
      }
    ],
    genre: {
      id: 'Petualangan Open-World 3D Nusantara',
      en: '3D Indonesian Open-World Adventure'
    },
    tagline: {
      id: 'Hidup boleh susah, petualangan harus mewah!',
      en: 'Life may be tough, but adventure must be grand!'
    },
    summary: {
      id: 'Jelajahi dunia open-world 3D khas Indonesia seluas 300 × 300 meter melintasi 6 kawasan terhubung — dari gang ramai Kampung Senggol dan Kali Ciliwung hingga sawah terasering, dermaga nelayan, dan perkemahan gunung dengan 26 tahap cerita dan 6 akhir berbeda.',
      en: 'Explore a continuous 300 × 300 m Indonesian 3D open world across 6 connected districts — from lively Kampung Senggol and Kali Ciliwung to terraced paddies, coastal piers and mountain campsites with 26 story steps and 6 endings.'
    },
    features: {
      id: [
        '8 karakter playable berbusana Nusantara (Ujang, Siti, Pak Darto, Bu Yati, Bang Jali, Mpok Nani, Mbah Karto, Mak Ijah) dan 30 warga berjadwal & berdaya ingat',
        'Kucing Oyen si kucing oranye yang ikut bertualang, plus Vespa klasik, Angkot, Perahu Jukung bercadik, dan gerobak Warung Bu Yati',
        '6 kawasan terhubung: Kampung Senggol, Kali Ciliwung, Kampung Ndeso, Terminal Akhir Dunia, Kampung Nelayan, dan Lereng Gunung + Sirkuit Balap RT 03',
        '26 tahap cerita dengan 6 akhir berbeda, balap Vespa, memancing, dan aktivitas harian warga',
        'Model 3D PBR realistis buatan Blender, genangan hujan reflektif, air laut berombak, suasana malam berbintang, dan 5 preset grafis',
        '100% offline untuk Windows, Linux, macOS, dan Android'
      ],
      en: [
        '8 playable characters in Indonesian attire (Ujang, Siti, Pak Darto, Bu Yati, Bang Jali, Mpok Nani, Mbah Karto, Mak Ijah) plus 30 residents with daily schedules and memory',
        'Oyen the orange tabby cat who follows you around, plus classic Vespa, Angkot minibuses, outrigger Perahu Jukung boats and Warung Bu Yati food cart',
        '6 connected districts: Kampung Senggol, Kali Ciliwung, Kampung Ndeso, Terminal Akhir Dunia, Kampung Nelayan and Lereng Gunung with the RT 03 race circuit',
        '26 story missions unlocking 6 distinct endings, Vespa racing, fishing and neighborhood activities',
        'Realistic Blender PBR 3D models, glossy raindrop puddles, animated Fresnel water, glowing kampung nights and 5 graphics presets',
        '100% offline on Windows, Linux, macOS and Android'
      ]
    }
  },
  {
    id: 'koboi-jaksel',
    repo: 'Koboi.Jaksel',
    title: 'Koboi Jaksel',
    version: 'v1.0.0',
    featured: true,
    bentoSize: 'normal',
    categories: ['openworld-3d', 'action', 'arcade-mp'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#f59e0b',
    creators: 'Ariana Mischa Fadhila & Raihanna Feyza Jasmine',
    repoUrl: REPO('Koboi.Jaksel'),
    releaseUrl: RELEASE('Koboi.Jaksel'),
    cover: {
      id: RAW('Koboi.Jaksel', 'docs/img/menu.jpg'),
      en: RAW('Koboi.Jaksel', 'docs/img/menu.jpg')
    },
    gallery: [
      {
        url: RAW('Koboi.Jaksel', 'docs/img/menu.jpg'),
        caption: { id: 'Menu utama Koboi Jaksel bergaya arcade light-gun 3D', en: 'Koboi Jaksel 3D arcade light-gun main menu' }
      },
      {
        url: RAW('Koboi.Jaksel', 'docs/img/level01.jpg'),
        caption: { id: 'Aksi tembak-tembakan on-rails di jalanan Jakarta Selatan', en: 'On-rails light-gun action in South Jakarta' }
      },
      {
        url: RAW('Koboi.Jaksel', 'docs/img/level09.jpg'),
        caption: { id: 'Pertarungan pasar malam dan suasana horor komedi Nusantara', en: 'Haunted night fair and Indonesian comedy-horror encounters' }
      },
      {
        url: RAW('Koboi.Jaksel', 'docs/img/level18.jpg'),
        caption: { id: 'Duel bos mitologi tiga fase dengan efek tembakan sinematik', en: 'Three-phase mythological boss encounter' }
      },
      {
        url: RAW('Koboi.Jaksel', 'docs/img/armory.jpg'),
        caption: { id: 'Gudang 12 senjata dan 7 jalur upgrade', en: 'Armory with 12 weapons and 7 upgrade tracks' }
      },
      {
        url: RAW('Koboi.Jaksel', 'docs/img/cabinet.jpg'),
        caption: { id: 'Mode kabinet arcade dengan dukungan light gun Sinden & Gun4IR', en: 'Arcade cabinet mode supporting Sinden and Gun4IR light guns' }
      }
    ],
    genre: {
      id: 'Tembak Light-Gun 3D',
      en: '3D Light-Gun Shooter'
    },
    tagline: {
      id: 'Di Indonesia yang macetnya punya raja dan minimarket angkernya tetap mencetak struk.',
      en: 'An Indonesia where traffic jams have kings and haunted minimarkets still print receipts.'
    },
    summary: {
      id: 'Game tembak orang pertama bergaya light-gun on-rails penuh aksi, komedi, horor, dan mitologi Nusantara melintasi 10 bab, 30 level, 30 bos tiga fase, co-op lokal maupun online, hingga bengkel pembuat level sendiri.',
      en: 'A first-person on-rails light-gun shooter blending action, comedy, horror and Indonesian mythology across 10 chapters, 30 levels, 30 three-phase bosses, local & online co-op, and a built-in level workshop.'
    },
    features: {
      id: [
        'Mode cerita 10 bab & 30 level dengan 30 bos tiga fase, jurus Perfect Shot, suvenir tersembunyi, dan rute rahasia',
        'Lokasi ikonik dari kemacetan Sudirman dan pasar malam berhantu hingga istana bayangan dan laut Bunaken',
        'Mode Arcade: score attack, boss rush, survival, malam horor, kekacauan komedi, daily glitch run, dan 24 tantangan bermedali',
        'Main berdua di satu layar atau 2–4 pemain online dengan kode ruangan',
        '4 karakter, 12 senjata, 7 jalur upgrade, album musuh, struk hasil permainan, dan Bengkel Level',
        'Mode kabinet arcade dengan dukungan light gun Sinden dan Gun4IR'
      ],
      en: [
        '10-chapter story across 30 levels, 30 three-phase bosses, Perfect Shot finishers, hidden souvenirs and secret routes',
        'Iconic stages from Sudirman traffic and haunted night fairs to shadow palaces and the sea of Bunaken',
        'Arcade modes: score attack, boss rush, endless survival, horror night, comedy chaos, daily glitch run and 24 medal challenges',
        '2-player split/shared screen or 2–4 players online via room code',
        '4 characters, 12 weapons, 7 upgrade tracks, enemy album, results receipt and in-game Level Workshop',
        'Arcade cabinet mode with Sinden and Gun4IR light-gun support'
      ]
    }
  },
  {
    id: 'indo-wild-hike',
    repo: 'Indo.Wild.Hike',
    title: 'Indo Wild Hike',
    version: 'v0.1.0',
    featured: true,
    bentoSize: 'normal',
    categories: ['openworld-3d'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#22c55e',
    creators: 'Ariana Mischa Fadhila & Raihanna Feyza Jasmine',
    repoUrl: REPO('Indo.Wild.Hike'),
    releaseUrl: RELEASE('Indo.Wild.Hike'),
    cover: {
      id: RAW('Indo.Wild.Hike', 'docs/screenshots/echo.png'),
      en: RAW('Indo.Wild.Hike', 'docs/screenshots/echo-en.png')
    },
    gallery: [
      {
        url: RAW('Indo.Wild.Hike', 'docs/screenshots/echo.png'),
        caption: { id: 'Mekanik Foto Gema — bidik persis foto 1979 untuk membuka jalur lama', en: 'Echo Photographs — frame the 1979 photo to reveal forgotten trails' }
      },
      {
        url: RAW('Indo.Wild.Hike', 'docs/screenshots/dawn.png'),
        caption: { id: 'Matahari terbit di Puncak Sangkala, pegunungan Jawa Barat', en: 'Sunrise on Sangkala Summit in the West Java mountains' }
      },
      {
        url: RAW('Indo.Wild.Hike', 'docs/screenshots/lake.png'),
        caption: { id: 'Danau berkabut misterius di Lembah Kabut', en: 'Misty mountain lake inside the Valley of Mist' }
      },
      {
        url: RAW('Indo.Wild.Hike', 'docs/screenshots/climb.png'),
        caption: { id: 'Mendaki tebing dan hutan bambu di wilayah seluas 4 km²', en: 'Climbing cliffs and bamboo trails across a 4 km² mountain region' }
      },
      {
        url: RAW('Indo.Wild.Hike', 'docs/screenshots/cook.png'),
        caption: { id: 'Memasak nasi liwet hangat di api unggun bersama rekan pendakian', en: 'Cooking nasi liwet by the campfire with your companion' }
      }
    ],
    genre: {
      id: 'Mendaki, Survival & Misteri 3D',
      en: '3D Hiking, Survival & Mystery'
    },
    tagline: {
      id: 'Ucapkan punten sebelum masuk, jangan bersiul setelah gelap, bawa pulang sampahmu.',
      en: 'Say punten before you enter, never whistle after dark, carry your litter home.'
    },
    summary: {
      id: 'Game 3D mendaki gunung, bertahan hidup, dan memecahkan misteri di pegunungan berkabut Jawa Barat. Cari fotografer satwa yang hilang di Lembah Kabut sebagai Arga atau Kirana dengan aturan pamali lokal sebagai mekanik utama.',
      en: 'A 3D hiking, survival and mystery game in West Java’s misty mountains. Search for a missing wildlife photographer in the Valley of Mist as Arga or Kirana, where local pamali taboos act as core gameplay rules.'
    },
    features: {
      id: [
        'Foto Gema: temukan lokasi foto tahun 1979 dan bidik persis sama untuk membuka jalur tersembunyi',
        'Pamali sebagai aturan main: beri salam di tempat keramat, jaga ketenangan di malam hari, dan bawa pulang sampah',
        'Kabut dinamis yang menutup dalam hitungan detik serta rekan pendakian yang membantu menyalakan api unggun',
        'Tingkat seram fleksibel: Mati, Ringan, Petualangan, atau Penuh dengan misteri tetap utuh',
        'Berburu satwa hanya dengan kamera — tidak ada hewan yang disakiti',
        'Main solo offline atau mendaki bersama 2–4 pemain di area 4 km² dengan 3 akhir cerita'
      ],
      en: [
        'Echo photographs: find where a 1979 photo was shot, align the exact frame and open forgotten trails',
        'Local pamali taboos as gameplay rules: greet sacred places, keep quiet after dark and leave no trace',
        'Fog rolling in within seconds alongside a companion who gathers wood, builds fires and senses danger',
        'Adjustable horror levels: Off, Mild, Adventure or Hardcore with the full mystery intact',
        'Camera-only wildlife photography — no animal is ever a target',
        'Solo offline or 2–4 player co-op hiking across a 4 km² region with 8 animals and 3 endings'
      ]
    }
  },
  {
    id: 'indo-wild-water',
    repo: 'Indo.Wild.Water',
    title: 'Indo Wild Water',
    version: 'v0.1.0',
    featured: true,
    bentoSize: 'normal',
    categories: ['openworld-3d', 'arcade-mp'],
    platforms: ['Windows', 'Linux', 'macOS', 'Android'],
    accent: '#06b6d4',
    creators: 'Ariana Mischa Fadhila & Raihanna Feyza Jasmine',
    repoUrl: REPO('Indo.Wild.Water'),
    releaseUrl: RELEASE('Indo.Wild.Water'),
    cover: {
      id: RAW('Indo.Wild.Water', 'docs/marketing/banner.jpg'),
      en: RAW('Indo.Wild.Water', 'docs/marketing/banner.jpg')
    },
    gallery: [
      {
        url: RAW('Indo.Wild.Water', 'docs/marketing/banner.jpg'),
        caption: { id: 'Banner resmi Indo Wild Water — selancar, arung jeram, dan kayak', en: 'Indo Wild Water official banner — surfing, rafting and kayaking' }
      },
      {
        url: RAW('Indo.Wild.Water', 'docs/images/barrel.jpg'),
        caption: { id: 'Menaklukkan ombak barrel Uluwatu Bali', en: 'Carving through the barrels of Uluwatu, Bali' }
      },
      {
        url: RAW('Indo.Wild.Water', 'docs/images/asahan.jpg'),
        caption: { id: 'Arung jeram deras di Sungai Asahan', en: 'White-water rafting down the Asahan rapids' }
      },
      {
        url: RAW('Indo.Wild.Water', 'docs/images/uluwatu-drone.jpg'),
        caption: { id: 'Sudut kamera drone di perairan pesisir Nusantara', en: 'Aerial drone view of coastal Indonesian surf breaks' }
      },
      {
        url: RAW('Indo.Wild.Water', 'docs/images/crocodile.jpg'),
        caption: { id: 'Ekspedisi sungai liar lengkap dengan satwa endemik Indonesia', en: 'Wild river expedition surrounded by endemic Indonesian wildlife' }
      }
    ],
    genre: {
      id: 'Selancar, Arung Jeram & Kayak 3D',
      en: '3D Surfing, Rafting & Kayaking'
    },
    tagline: {
      id: 'Taklukkan ombaknya. Baca arusnya. Pulang bawa cerita.',
      en: 'Ride the waves. Read the river. Come home with a story.'
    },
    summary: {
      id: 'Game 3D selancar, arung jeram, dan kayak keliling Indonesia — mulai dari barrel Uluwatu, jeram Asahan, sungai buaya Mamberamo, hingga balap kayak kanal Jakarta di 19 arena dan 13 mode permainan.',
      en: 'A 3D surfing, rafting and kayaking adventure across Indonesia — from Uluwatu barrels and Asahan rapids to Mamberamo crocodile waters and Jakarta canal kayak races across 19 arenas and 13 modes.'
    },
    features: {
      id: [
        '19 arena air Nusantara: 6 spot selancar, 6 sungai & rawa, 5 perairan kota, dan 2 danau',
        '13 mode: free surf, kejuaraan, trick battle, balapan, penyelamatan, bersih sungai, ekspedisi, banjir, dan evakuasi tsunami',
        '17 kendaraan air dari shortboard dan rakit hingga perahu tradisional dan ban dalam dengan kendali Arcade & Simulasi',
        'Satwa perairan hidup: hiu, pari manta, lumba-lumba, penyu, buaya, orangutan, dan burung julang',
        'Karakter pria dan wanita berkemampuan setara dengan busana batik megamendung dan hijab olahraga',
        'Mode cerita, tantangan harian, ghost run, replay, mode foto — tersedia di desktop & Android'
      ],
      en: [
        '19 Indonesian water arenas: 6 surf breaks, 6 rivers & swamps, 5 urban waterways and 2 lakes',
        '13 modes including free surf, championship, trick battle, races, rescue, river clean-up, expedition, flood rush and tsunami evacuation',
        '17 watercraft from shortboards and rafts to traditional canoes and inner tubes with Arcade & Simulation physics',
        'Living wildlife: sharks, manta rays, dolphins, turtles, crocodiles, orangutans and hornbills',
        'Male and female riders equal in every stat, featuring batik megamendung sleeves and sport hijab options',
        'Story, daily challenges, ghost runs, replays and photo mode on desktop and Android'
      ]
    }
  },
  {
    id: 'akamsi',
    repo: 'Akamsi',
    title: 'Akamsi: Anak Kampung Sini',
    version: 'v0.3.0',
    featured: true,
    bentoSize: 'normal',
    categories: ['openworld-3d', 'arcade-mp', 'kids-creative'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#a855f7',
    creators: 'Raihanna Feyza Jasmine & Syubadubin Studios',
    repoUrl: REPO('Akamsi'),
    releaseUrl: RELEASE('Akamsi'),
    cover: {
      id: RAW('Akamsi', 'docs/screenshots/01-launcher.png'),
      en: RAW('Akamsi', 'docs/screenshots/01-launcher.png')
    },
    gallery: [
      {
        url: RAW('Akamsi', 'docs/screenshots/01-launcher.png'),
        caption: { id: 'Launcher 3D Akamsi dengan 9 game bawaan khas Indonesia', en: 'Akamsi 3D launcher featuring 9 built-in Indonesian games' }
      },
      {
        url: RAW('Akamsi', 'docs/screenshots/04-kampung-chaos.png'),
        caption: { id: 'Kampung Chaos — aksi seru bersama tim AI & NPC', en: 'Kampung Chaos — lively action with commandable AI teammates' }
      },
      {
        url: RAW('Akamsi', 'docs/screenshots/08-malam-jumat.png'),
        caption: { id: 'Malam Jumat — petualangan horor kocak khas kampung', en: 'Malam Jumat — spooky-funny kampung folklore adventure' }
      },
      {
        url: RAW('Akamsi', 'docs/screenshots/11-studio-editor.png'),
        caption: { id: 'Akamsi Studio — editor dunia 3D dan skrip C# aman', en: 'Akamsi Studio — 3D world builder with sandboxed C# scripting' }
      },
      {
        url: RAW('Akamsi', 'docs/screenshots/12-studio-build-with-prompt.png'),
        caption: { id: 'Bangun dengan Prompt — ciptakan dunia 3D dengan bantuan AI', en: 'Build with Prompt — generate 3D worlds with AI assistance' }
      }
    ],
    genre: {
      id: 'Platform Pembuatan Game 3D',
      en: '3D Game Creation Platform'
    },
    tagline: {
      id: 'Platform game 3D penuh karakter, humor, budaya, legenda, dan mitologi Indonesia.',
      en: 'A 3D game platform full of Indonesian characters, humor, culture, legends and myths.'
    },
    summary: {
      id: 'Mainkan 9 game 3D bawaan secara offline bersama teman AI atau online di server khusus, lalu bangun dunia dan game sendiri menggunakan Akamsi Studio serta fitur Build with Prompt.',
      en: 'Play 9 built-in 3D games offline with commandable AI teammates or online on a dedicated server, then build and publish your own worlds inside Akamsi Studio.'
    },
    features: {
      id: [
        '9 game bawaan: Kampung Chaos, Malam Jumat, Manasik Haji & Umrah, Legenda Nusantara, Angkot Racing, Warung Tycoon, Pendekar Jalanan, Penjaga Rimba, Kerajaan Langit',
        'Main offline bersama tim AI yang bisa diperintah (ikuti, tunggu, bantu, cari, mundur) dengan label "AI" transparan',
        'Akamsi Studio: bangun dunia 3D, tulis skrip C# sandboxed, uji coba langsung, dan terbitkan dengan moderasi',
        'Build with Prompt: rancang dunia game dengan bantuan AI, mendukung lampiran gambar dan dokumen',
        '19 karakter & NPC 3D beranimasi dari Pak RT dan abang bakso hingga pocong, kuntilanak, dan Buto Ijo',
        'Ramah anak secara bawaan, tanpa pay-to-win dan tanpa gacha berbayar'
      ],
      en: [
        '9 built-in games: Kampung Chaos, Malam Jumat, Manasik Haji & Umrah, Legenda Nusantara, Angkot Racing, Warung Tycoon, Pendekar Jalanan, Penjaga Rimba & Kerajaan Langit',
        'Offline AI squad you can command (follow, wait, help, search, retreat), always clearly labeled "AI"',
        'Akamsi Studio: craft 3D worlds, write sandboxed C# scripts, playtest instantly and submit for moderation',
        'Build with Prompt: create worlds with AI help including image and document attachments',
        '19 animated 3D characters & NPCs from Pak RT and the bakso vendor to pocong, kuntilanak and Buto Ijo',
        'Child-safe by default with zero pay-to-win and zero paid gacha'
      ]
    }
  },
  {
    id: 'kreasiku',
    repo: 'Kreasiku',
    title: 'Kreasiku: Dunia Imajinasi Anak Nusantara',
    version: 'v1.0.1',
    featured: false,
    bentoSize: 'normal',
    categories: ['kids-creative'],
    platforms: ['Windows', 'Linux', 'macOS', 'Android'],
    accent: '#ec4899',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Kreasiku'),
    releaseUrl: RELEASE('Kreasiku'),
    cover: {
      id: RAW('Kreasiku', 'docs/screenshots/02-kampung-pelangi.png'),
      en: RAW('Kreasiku', 'docs/screenshots/02-kampung-pelangi.png')
    },
    gallery: [
      {
        url: RAW('Kreasiku', 'docs/screenshots/02-kampung-pelangi.png'),
        caption: { id: 'Kampung Pelangi — pusat 15 studio kreativitas anak', en: 'Kampung Pelangi — vibrant hub of 15 open creative studios' }
      },
      {
        url: RAW('Kreasiku', 'docs/screenshots/01-hero-splash.png'),
        caption: { id: 'Layar pembuka penuh warna bersama 5 maskot Kreasiku', en: 'Colorful welcome splash featuring the 5 Kreasiku mascots' }
      },
      {
        url: RAW('Kreasiku', 'docs/screenshots/03-rumah-lukis.png'),
        caption: { id: 'Rumah Lukis untuk menggambar dan membatik bebas', en: 'Painting and batik creative studio' }
      },
      {
        url: RAW('Kreasiku', 'docs/screenshots/04-studio-warna.png'),
        caption: { id: 'Studio Warna ramah anak tanpa kalah-menang', en: 'Stress-free coloring studio for young creators' }
      }
    ],
    genre: {
      id: 'Sandbox Kreativitas Anak',
      en: 'Creative Sandbox for Kids'
    },
    tagline: {
      id: 'Imajinasi Tanpa Batas, Kreasi Penuh Warna!',
      en: 'Limitless Imagination, Colorful Creations!'
    },
    summary: {
      id: 'Ruang bermain kreatif untuk anak usia 4–12 tahun di Kampung Pelangi. Bebas melukis, membatik, membuat origami, bermain musik Nusantara, dan permainan tradisional tanpa iklan maupun pelacakan.',
      en: 'A joyful creative sandbox for ages 4–12 in Rainbow Village. Paint, craft batik, fold origami, play traditional Indonesian instruments and enjoy classic games — 100% ad-free and offline.'
    },
    features: {
      id: [
        '15 studio terbuka sepenuhnya ditemani 5 maskot: Kiki, Bimo, Naya, Lala, dan Jaka',
        'Melukis, mewarnai, origami, kerajinan daur ulang, batik, tanah liat, dan istana pasir',
        'Karya terhubung lintas studio: batik buatanmu bisa dipakai boneka, dipajang di rumah, atau jadi layang-layang',
        'Main angklung, gamelan, kolintang, suling, kendang, dan rebana dengan sequencer 8 langkah',
        'Permainan tradisional seperti congklak',
        'Aman untuk anak & offline penuh: tanpa iklan, tanpa pelacakan, dilengkapi Parent Gate — tersedia di Android'
      ],
      en: [
        '15 unlocked studios hosted by 5 mascots: Kiki, Bimo, Naya, Lala and Jaka',
        'Painting, coloring, origami, recycling crafts, batik, clay sculpting and sandcastles',
        'Cross-studio creations: wear your batik in the doll salon, hang it in your house or fly it on a kite',
        'Play angklung, gamelan, kolintang, suling, kendang and rebana with an 8-step music sequencer',
        'Traditional Indonesian games including congklak',
        'Kid-safe & offline: zero ads, zero tracking, parent gate — available on desktop and Android'
      ]
    }
  },
  {
    id: 'indonesian-beauty',
    repo: 'Indonesia.Beauty',
    title: 'Indonesian Beauty',
    version: 'v1.0.0',
    featured: false,
    bentoSize: 'normal',
    categories: ['kids-creative'],
    platforms: ['Windows', 'Linux', 'macOS', 'Android'],
    accent: '#f43f5e',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Indonesia.Beauty'),
    releaseUrl: RELEASE('Indonesia.Beauty'),
    cover: {
      id: RAW('Indonesia.Beauty', 'docs/screenshots/01-home-hub-id.png'),
      en: RAW('Indonesia.Beauty', 'docs/screenshots/01-home-hub-en.png')
    },
    gallery: [
      {
        url: RAW('Indonesia.Beauty', 'docs/screenshots/01-home-hub-id.png'),
        caption: { id: 'Beranda studio fashion dan desain batik Nusantara', en: 'Indonesian Beauty fashion studio home hub' }
      },
      {
        url: RAW('Indonesia.Beauty', 'docs/marketing/art-raw/keyart-banner-wide.png'),
        caption: { id: 'Key art busana tradisional dari Aceh sampai Papua', en: 'Key art celebrating Indonesian attire from Aceh to Papua' }
      },
      {
        url: RAW('Indonesia.Beauty', 'docs/screenshots/02-character-creator.png'),
        caption: { id: '12 model daerah dan 8 pilihan warna kulit inklusif', en: '12 regional models and 8 inclusive skin tones' }
      },
      {
        url: RAW('Indonesia.Beauty', 'docs/screenshots/03-makeup-studio.png'),
        caption: { id: 'Cermin rias interaktif dengan sapuan kuas langsung', en: 'Interactive make-up mirror with direct brush strokes' }
      }
    ],
    genre: {
      id: 'Fashion, Make-Up & Batik Anak',
      en: 'Fashion, Make-Up & Batik Design'
    },
    tagline: {
      id: 'Cantik dengan Gayamu, Bersinar dengan Kreativitasmu!',
      en: 'Dress Your Dreams, Shine Your Style!'
    },
    summary: {
      id: 'Game fashion, rias wajah, dan desain batik canting untuk usia 6–15 tahun. Jadilah penata gaya, desainer, pemilik butik, dan fotografer majalah merayakan busana Nusantara dari Aceh hingga Papua.',
      en: 'A fashion, make-up and batik canting design game for ages 6–15. Become a stylist, designer, boutique owner and magazine photographer celebrating heritage fashion from Aceh to Papua.'
    },
    features: {
      id: [
        '12 model dari berbagai daerah & 8 warna kulit dengan kebaya, batik, songket, ulos, tenun ikat, baju bodo, dan hijab couture',
        'Cermin rias interaktif: sapukan kuas riasan langsung ke wajah model',
        'Lab batik canting: lukis motif kainmu sendiri dan langsung kenakan pada model',
        'Perjalanan fashion melintasi 19 provinsi lengkap dengan cerita budaya dan kuis',
        'Kontes runway yang menilai kreativitas, bukan penampilan fisik atau warna kulit',
        'Cerita 10 bab, butik 9 sayap, 3 mini-game (termasuk nail art), studio foto majalah — hadir di Android'
      ],
      en: [
        '12 models from across Indonesia & 8 skin tones wearing kebaya, batik, songket, ulos, tenun ikat, baju bodo and hijab couture',
        'Interactive make-up mirror where you brush directly onto the model',
        'Batik canting lab: paint your own fabric patterns and dress your model immediately',
        'Fashion tour across 19 provinces with cultural stories and quizzes',
        'Runway contests judged strictly on creativity, never on looks or skin tone',
        '10-chapter story, 9-wing boutique, 3 mini-games including nail art, magazine photo studio — also on Android'
      ]
    }
  },
  {
    id: 'tarung-derajat',
    repo: 'Tarung.Derajat',
    title: 'Tarung Derajat: Legenda Jagoan Nusantara',
    version: 'v1.0.0',
    featured: false,
    bentoSize: 'normal',
    categories: ['action'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#ef4444',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Tarung.Derajat'),
    releaseUrl: RELEASE('Tarung.Derajat'),
    cover: {
      id: RAW('Tarung.Derajat', 'docs/screenshots/07_ui_title_screen.png'),
      en: RAW('Tarung.Derajat', 'docs/screenshots/07_ui_title_screen.png')
    },
    gallery: [
      {
        url: RAW('Tarung.Derajat', 'docs/screenshots/07_ui_title_screen.png'),
        caption: { id: 'Layar judul pixel-art Tarung Derajat: Legenda Jagoan Nusantara', en: 'Tarung Derajat pixel-art title screen' }
      },
      {
        url: RAW('Tarung.Derajat', 'docs/screenshots/03_gameplay_jakarta_combat.png'),
        caption: { id: 'Aksi kombo beat ’em up di jalanan Jakarta', en: 'Chain-combo beat ’em up combat in Jakarta streets' }
      },
      {
        url: RAW('Tarung.Derajat', 'docs/screenshots/04_gameplay_bandung_rain.png'),
        caption: { id: 'Pertarungan di bawah hujan Bandung dengan musik gamelan-synthwave', en: 'Rainy Bandung stage backed by adaptive gamelan-synthwave music' }
      },
      {
        url: RAW('Tarung.Derajat', 'docs/screenshots/05_boss_sang_mahajago.png'),
        caption: { id: 'Duel epik 4 fase melawan Sang Mahajago', en: 'Four-phase final boss duel against Sang Mahajago' }
      },
      {
        url: RAW('Tarung.Derajat', 'docs/screenshots/08_ui_nusantara_12_chapters.png'),
        caption: { id: 'Peta petualangan 12 bab dari Jakarta hingga Papua', en: '12-chapter adventure map from Jakarta to Papua' }
      }
    ],
    genre: {
      id: 'Beat ’em Up 2D Pixel-Art RPG',
      en: '2D Pixel-Art Beat ’em Up RPG'
    },
    tagline: {
      id: 'Satu Nusantara, Seribu Jagoan, Sejuta Jurus!',
      en: 'One Archipelago, A Thousand Champions, A Million Techniques!'
    },
    summary: {
      id: 'Beat ’em up 2D pixel-art dengan elemen petualangan dan RPG. Empat jagoan kampung turun ke jalan melawan Lingkar Hitam Nusantara melintasi 12 wilayah Indonesia dengan sistem Wayang Perfect Parry dan Jurus Sabar.',
      en: 'A 2D pixel-art beat ’em up with adventure and RPG depth. Four neighborhood champions battle the Lingkar Hitam Nusantara across 12 Indonesian regions with Wayang Perfect Parry and non-violent Jurus Sabar.'
    },
    features: {
      id: [
        '4 jagoan utama (Bang Jali, Mbak Sekar, Ujang, Mbah Kromo) plus 6 karakter rahasia',
        'Kombo berantai, air juggle, bantingan, Wayang Perfect Parry, Mode Nekat, dan Jurus Sabar',
        '12 bab dari Jakarta dan Hujan Bandung hingga IKN, Papua, dan duel 4 fase melawan Sang Mahajago',
        'Warung hub dengan 12 kuliner Nusantara sebagai buff, skill tree 5 cabang, kostum, dan ensiklopedia budaya',
        'Musik gamelan-synthwave adaptif yang berubah saat bos memasuki fase kedua',
        '9 mode termasuk co-op 2 pemain, Boss Rush, Survival, Kampung Defense, dan 4 akhir cerita bercabang'
      ],
      en: [
        '4 heroes (Bang Jali, Mbak Sekar, Ujang, Mbah Kromo) plus 6 unlockable secret fighters',
        'Chain combos, air juggles, throws, Wayang Perfect Parry, Mode Nekat comebacks and non-violent Jurus Sabar',
        '12 chapters from Jakarta and rainy Bandung to IKN, Papua and a 4-phase final duel against Sang Mahajago',
        'Warung hub featuring 12 Indonesian food buffs, 5-branch skill tree, costumes, side quests and culture encyclopedia',
        'Adaptive gamelan-synthwave soundtrack that transforms during boss phase 2',
        '9 game modes including 2-player co-op, Boss Rush, Survival, Kampung Defense and 4 branching endings'
      ]
    }
  },
  {
    id: 'operasi-nusantara',
    repo: 'Operasi.Nusantara',
    title: 'Bang Codet: Operasi Nusantara',
    version: 'v1.0.0',
    featured: false,
    bentoSize: 'normal',
    categories: ['action', 'arcade-mp'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#ea580c',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Operasi.Nusantara'),
    releaseUrl: RELEASE('Operasi.Nusantara'),
    cover: {
      id: RAW('Operasi.Nusantara', 'docs/marketing/01_launch_banner_16x9.png'),
      en: RAW('Operasi.Nusantara', 'docs/marketing/01_launch_banner_16x9.png')
    },
    gallery: [
      {
        url: RAW('Operasi.Nusantara', 'docs/marketing/01_launch_banner_16x9.png'),
        caption: { id: 'Satgas Garuda Hitam beraksi di Malam Tujuh Gerbang', en: 'Task Force Garuda Hitam launch banner' }
      },
      {
        url: RAW('Operasi.Nusantara', 'docs/screenshots/01_title_screen.png'),
        caption: { id: 'Layar judul Bang Codet: Operasi Nusantara', en: 'Bang Codet: Operasi Nusantara title screen' }
      },
      {
        url: RAW('Operasi.Nusantara', 'docs/screenshots/02_archipelago_map.png'),
        caption: { id: 'Peta operasi 10 sektor dari Tanah Abang hingga Bali dan IKN', en: '10-sector tactical map from Tanah Abang to Bali and IKN' }
      },
      {
        url: RAW('Operasi.Nusantara', 'docs/screenshots/03_operator_armory.png'),
        caption: { id: '5 operator Satgas lengkap dengan senjata dan pusaka', en: '5 operators with custom weaponry and Nusantara relics' }
      }
    ],
    genre: {
      id: 'Run & Gun Aksi 2D',
      en: '2D Run & Gun Action'
    },
    tagline: {
      id: 'Saat Malam Tujuh Gerbang membelah langit Nusantara, Satgas Garuda Hitam maju terdepan.',
      en: 'When the Night of Seven Gates tears open the Indonesian sky, Task Force Garuda Hitam strikes back.'
    },
    summary: {
      id: 'Aksi run-and-gun 2D eksplosif memimpin 5 operator Satgas Garuda Hitam menghadapi preman, satwa mutan, makhluk gaib, dan robot tempur melintasi 10 sektor Indonesia — mendukung co-op hingga 4 pemain.',
      en: 'High-octane 2D run-and-gun action leading Task Force Garuda Hitam against city gangs, mutant wildlife, mythic spirits and combat mechs across 10 Indonesian sectors — with 1–4 player co-op.'
    },
    features: {
      id: [
        '5 operator (Letnan Arya, Sersan Bima, Kopral Jaka, Kapten Ratih, Mayor Wira) dengan senjata & skill Garuda unik',
        '10 sektor mulai dari Pasar Tanah Abang dan Tanjung Priok hingga Bali dan IKN',
        '25 musuh & bos termasuk genderuwo, pocong, mecha harimau, serta bos rahasia Nyi Roro Kidul, Garuda Kuno, dan Batara Kala',
        '6 kendaraan tempur: motor trail, Panser Anoa, Tank Harimau, helikopter, perahu tempur, dan Jetpack Garuda',
        'Tabung gas melon 3 kg eksplosif, misi selamatkan warga, serta pusaka Keris Petir dan Jamu Beras Kencur',
        '4 mode permainan: Story, Survival, Boss Rush, dan Co-op 1–4 pemain'
      ],
      en: [
        '5 operators (Letnan Arya, Sersan Bima, Kopral Jaka, Kapten Ratih, Mayor Wira) with unique Garuda skills',
        '10 sectors spanning Pasar Tanah Abang and Tanjung Priok to Bali and IKN',
        '25 enemies & bosses including genderuwo, pocong, mecha tiger and secret bosses Nyi Roro Kidul, Garuda Kuno & Batara Kala',
        '6 vehicles: trail bike, Anoa APC, Harimau tank, helicopter, assault boat and Garuda jetpack',
        'Explosive 3 kg LPG canisters, civilian rescues, Keris Petir and Jamu Beras Kencur relics',
        '4 modes: Story, Survival, Boss Rush and 1–4 player co-op'
      ]
    }
  },
  {
    id: 'rampage-nusantara',
    repo: 'Rampage.Nusantara',
    title: 'Rampage Nusantara',
    version: 'v1.0.0',
    featured: false,
    bentoSize: 'normal',
    categories: ['action', 'arcade-mp'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#84cc16',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Rampage.Nusantara'),
    releaseUrl: RELEASE('Rampage.Nusantara'),
    cover: {
      id: RAW('Rampage.Nusantara', 'docs/marketing/01_launch_banner_16x9.png'),
      en: RAW('Rampage.Nusantara', 'docs/marketing/01_launch_banner_16x9.png')
    },
    gallery: [
      {
        url: RAW('Rampage.Nusantara', 'docs/marketing/01_launch_banner_16x9.png'),
        caption: { id: 'Monster legenda Nusantara mengamuk di kota-kota besar Indonesia', en: 'Mythic Nusantara kaiju smashing Indonesia’s iconic skylines' }
      },
      {
        url: RAW('Rampage.Nusantara', 'docs/screenshots/02_title_screen.png'),
        caption: { id: 'Layar pembuka arcade Rampage Nusantara', en: 'Rampage Nusantara arcade title screen' }
      },
      {
        url: RAW('Rampage.Nusantara', 'docs/screenshots/03_titan_city_select.png'),
        caption: { id: 'Pilih 4 raksasa dan 6 kota besar Nusantara', en: 'Choose from 4 mythic giants across 6 major Indonesian cities' }
      },
      {
        url: RAW('Rampage.Nusantara', 'docs/screenshots/04_gameplay_jakarta_rampage.png'),
        caption: { id: 'Aksi hancurkan gedung dan lempar angkot di Jakarta', en: 'City-smashing chaos with throwable angkot and TransJakarta buses in Jakarta' }
      }
    ],
    genre: {
      id: 'Arcade Penghancur Kota 2D',
      en: '2D City-Smashing Arcade'
    },
    tagline: {
      id: 'Saat monster legenda Nusantara mengamuk, tidak ada gedung yang aman.',
      en: 'When the mythic monsters of Nusantara rampage, no skyscraper stands safe.'
    },
    summary: {
      id: 'Game arcade 2D penuh kehancuran seru bersama 4 raksasa legenda (Begu Ganjang, Gaban, Genderuwo, Komodo) menghancurkan 6 kota besar Indonesia hingga duel melawan bos Mech Garuda-X.',
      en: 'A 2D city-smashing arcade brawler featuring 4 mythic giants (Begu Ganjang, Gaban, Genderuwo and Komodo) tearing through 6 Indonesian cities up to the Mech Garuda-X boss battle in Bali.'
    },
    features: {
      id: [
        '4 monster raksasa (Begu Ganjang, Gaban, Genderuwo, Komodo) masing-masing dengan jurus pamungkas',
        '6 kota dengan landmark asli: Jakarta (Monas), IKN, Yogyakarta (Prambanan), Surabaya (Suramadu), Bandung (Gedung Sate), Bali (GWK)',
        'Jalanan hidup penuh tukang bakso, ojol, dan kendaraan angkot, bajaj, serta TransJakarta yang bisa dilempar',
        'Eskalasi respons militer dari Siaga 1 hingga Siaga 5 menuju bos Mech Garuda-X di Bali',
        '4 mode termasuk kampanye, survival, dan co-op 1–4 pemain dengan musik gamelan modern & gondang Batak'
      ],
      en: [
        '4 giant monsters (Begu Ganjang, Gaban, Genderuwo, Komodo dragon), each with a signature ultimate',
        '6 cities with landmarks: Jakarta (Monas), IKN, Yogyakarta (Prambanan), Surabaya (Suramadu), Bandung (Gedung Sate) and Bali (GWK)',
        'Lively streets with bakso sellers, ride-hailing riders and throwable angkot, bajaj and TransJakarta buses',
        'Escalating military response from Siaga 1 to 5 culminating in the Mech Garuda-X boss in Bali',
        '4 modes including campaign, survival and 1–4 player co-op backed by modern gamelan & Batak gondang'
      ]
    }
  },
  {
    id: 'garuda-kapak',
    repo: 'Garuda.Kapak',
    title: 'Garuda Kapak: Legenda Nusantara',
    version: 'v1.0.2',
    featured: true,
    bentoSize: 'normal',
    categories: ['action', 'arcade-mp'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#d97706',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Garuda.Kapak'),
    releaseUrl: RELEASE('Garuda.Kapak'),
    cover: {
      id: RAW('Garuda.Kapak', 'docs/marketing/promo_hero_banner_16x9.png'),
      en: RAW('Garuda.Kapak', 'docs/marketing/promo_hero_banner_16x9.png')
    },
    gallery: [
      {
        url: RAW('Garuda.Kapak', 'docs/marketing/promo_hero_banner_16x9.png'),
        caption: { id: 'Lima pendekar Nusantara dalam Garuda Kapak', en: 'Five unlikely Indonesian heroes in Garuda Kapak' }
      },
      {
        url: RAW('Garuda.Kapak', 'docs/screenshots/ui_title.png'),
        caption: { id: 'Layar judul bergaya arcade beat ’em up 2.5D', en: 'Classic 2.5D arcade beat ’em up title screen' }
      },
      {
        url: RAW('Garuda.Kapak', 'docs/screenshots/gameplay_jakarta.png'),
        caption: { id: 'Kombo jalanan hingga peringkat gaya SSS · GARUDA!', en: 'Street brawling combos scaling up to SSS · GARUDA!' }
      },
      {
        url: RAW('Garuda.Kapak', 'docs/screenshots/gameplay_mounted_combat.png'),
        caption: { id: 'Bertempur menunggang 6 tunggangan mitologi Nusantara', en: 'Mounted combat across 6 legendary beasts' }
      },
      {
        url: RAW('Garuda.Kapak', 'docs/screenshots/gameplay_wayang_ultimate.png'),
        caption: { id: 'Jurus pamungkas sinematik bertema bayangan wayang kulit', en: 'Cinematic wayang shadow-theatre ultimate attack' }
      },
      {
        url: RAW('Garuda.Kapak', 'docs/screenshots/gameplay_kalanaga_boss.png'),
        caption: { id: 'Duel bos 3 fase Maharaja Kala Naga', en: 'Three-phase final boss Maharaja Kala Naga' }
      }
    ],
    genre: {
      id: 'Beat ’em Up 2.5D Arcade',
      en: '2.5D Arcade Beat ’em Up'
    },
    tagline: {
      id: 'Ketika legenda Nusantara bangkit dan kegelapan menguasai negeri, lima pendekar tak terduga menjadi harapan terakhir Indonesia.',
      en: 'When the legends of Nusantara awaken and darkness consumes the archipelago, five unlikely heroes become Indonesia’s last hope.'
    },
    summary: {
      id: 'Beat ’em up 2.5D bergaya arcade klasik ala Golden Axe bertema Nusantara — lengkap dengan 5 pendekar ikonik, 6 tunggangan mitologi, jurus ultimate wayang kulit, dan co-op 4 pemain.',
      en: 'A classic 2.5D arcade beat ’em up steeped in Indonesian lore — featuring 5 iconic heroes, 6 rideable mythic mounts, wayang shadow-theatre ultimates and 4-player co-op.'
    },
    features: {
      id: [
        '5 pahlawan (Joni STM, Wiro Sableng, Gaban, Surti, Habib Sorban) dengan jurus khas & ultimate wayang kulit',
        'Kombo udara, bantingan, parry, kombo tim, dan meteran gaya hingga SSS · GARUDA!',
        '6 tunggangan: Kuda Sandelwood, Kerbau Raksasa, Komodo Tempur, Garuda Muda, Harimau Jawa Mistis, Naga Laut Selatan',
        '10 tahap plus tahap rahasia dari Jakarta dan Pasar Malam hingga Borobudur dan Istana Kegelapan',
        '20 jenis musuh dan bos 3 fase Maharaja Kala Naga, plus 6 mode (Story, Survival, Boss Rush, Roguelike, Co-op 4 pemain)'
      ],
      en: [
        '5 heroes (Joni STM, Wiro Sableng, Gaban, Surti, Habib Sorban) with signature moves and wayang ultimates',
        'Air combos, grabs, throws, parries, team combos and style ranks up to SSS · GARUDA!',
        '6 mounts: Sandelwood Horse, Giant Buffalo, War Komodo, Young Garuda, Mystic Javanese Tiger & Southern Sea Dragon',
        '10 stages plus a secret stage from Jakarta alleys and night markets to Borobudur and the Palace of Darkness',
        '20 enemy types, 3-phase final boss Maharaja Kala Naga and 6 modes including Roguelike and 4-player co-op'
      ]
    }
  },
  {
    id: 'sim-ndeso',
    repo: 'Sim.Ndeso',
    title: 'Sim Ndeso',
    version: 'v1.2.1',
    featured: false,
    bentoSize: 'normal',
    categories: ['strategy-sim'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#65a30d',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Sim.Ndeso'),
    releaseUrl: RELEASE('Sim.Ndeso'),
    cover: {
      id: RAW('Sim.Ndeso', 'docs/images/01-title-screen.png'),
      en: RAW('Sim.Ndeso', 'docs/images/01-title-screen.png')
    },
    gallery: [
      {
        url: RAW('Sim.Ndeso', 'docs/images/01-title-screen.png'),
        caption: { id: 'Sim Ndeso — simulasi membangun kampung isometrik 2D', en: 'Sim Ndeso — 2D isometric Indonesian village builder' }
      },
      {
        url: RAW('Sim.Ndeso', 'docs/images/02-village-daylight.png'),
        caption: { id: 'Suasana pagi kampung lengkap dengan sawah, warteg, dan 48 bangunan', en: 'Daylight kampung life with rice fields, warteg and 48 buildings' }
      },
      {
        url: RAW('Sim.Ndeso', 'docs/images/03-malam-jumat-kliwon.png'),
        caption: { id: 'Malam Jumat Kliwon — aktifkan pos kamling dan kentongan ronda!', en: 'Malam Jumat Kliwon — defend your village with guard posts and kentongan!' }
      },
      {
        url: RAW('Sim.Ndeso', 'docs/images/04-market-rtrw-overlay.png'),
        caption: { id: 'Kelola ekonomi pasar, 4 RW, dan kampanye Pilkades', en: 'Manage village markets, four RWs and the Pilkades election' }
      }
    ],
    genre: {
      id: 'Simulasi Membangun Desa',
      en: 'Village-Building Simulation'
    },
    tagline: {
      id: 'Bangun kampung, hadapi takdir, kelola warga... dan jangan lupa, ada pocong di kuburan RW 04.',
      en: 'Build the kampung, face your fate, manage the villagers... and don’t forget, there’s a pocong in the RW 04 graveyard.'
    },
    summary: {
      id: 'Jadilah Kepala Desa dalam game simulasi membangun kampung isometrik 2D. Kelola 48 bangunan khas Indonesia, politik RT/RW, karnaval 17 Agustus, Pilkades, hingga ronda Malam Jumat Kliwon.',
      en: 'Step into the shoes of a Kepala Desa in this 2D isometric kampung builder. Balance 48 Indonesian buildings, RT/RW politics, cultural festivals, village elections and spooky Malam Jumat Kliwon nights.'
    },
    features: {
      id: [
        '48 bangunan khas Indonesia: rumah warga, warung kopi, warteg, sawah, kolam lele, pos kamling, masjid, dan pasar malam',
        'Warga bernama lengkap dengan 10 profesi dari petani, guru, pedagang hingga hansip',
        'Empat RW dengan kebutuhan infrastruktur masing-masing dari jalan aspal sampai lampu jalan',
        'Kalender weton Jawa: saat Malam Jumat Kliwon, usir pocong, kuntilanak, genderuwo, dan tuyul dengan kentongan ronda & pengajian',
        'Karnaval 17 Agustus, wayang kulit, hajatan, dan kampanye pemilihan kepala desa (Pilkades)'
      ],
      en: [
        '48 Indonesian buildings: homes, coffee stalls, warteg eateries, rice fields, catfish ponds, guard posts, mosques and night markets',
        'Named villagers across 10 professions from farmers and teachers to traders and village guards',
        'Four distinct RW neighborhoods each with unique infrastructure needs',
        'Javanese weton calendar: ward off pocong, kuntilanak, genderuwo and tuyul on Malam Jumat Kliwon using street lights, guard posts and kentongan',
        'Independence Day carnivals, wayang kulit shows, feasts and Pilkades election campaigns'
      ]
    }
  },
  {
    id: 'nusantara-heroes',
    repo: 'Nusantara.Heroes',
    title: 'Nusantara Heroes: Rise of the Archipelago',
    version: 'v1.0.0',
    featured: false,
    bentoSize: 'normal',
    categories: ['strategy-sim'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#eab308',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Nusantara.Heroes'),
    releaseUrl: RELEASE('Nusantara.Heroes'),
    cover: {
      id: RAW('Nusantara.Heroes', 'docs/screenshots/01_title_screen.png'),
      en: RAW('Nusantara.Heroes', 'docs/screenshots/01_title_screen.png')
    },
    gallery: [
      {
        url: RAW('Nusantara.Heroes', 'docs/screenshots/01_title_screen.png'),
        caption: { id: 'Nusantara Heroes — RPG strategi fantasi kerajaan Nusantara', en: 'Nusantara Heroes — turn-based fantasy strategy RPG' }
      },
      {
        url: RAW('Nusantara.Heroes', 'docs/screenshots/02_expedition_setup.png'),
        caption: { id: 'Pilih 7 kerajaan Nusantara dan pahlawan legendaris', en: 'Choose from 7 Indonesian kingdoms and legendary heroes' }
      },
      {
        url: RAW('Nusantara.Heroes', 'docs/screenshots/03_adventure_map.png'),
        caption: { id: 'Peta petualangan kepulauan dengan pusaka kuno', en: 'Living archipelago adventure map filled with ancient relics' }
      },
      {
        url: RAW('Nusantara.Heroes', 'docs/screenshots/04_keraton_town.png'),
        caption: { id: 'Kelola kota keraton dan rekrut 49 makhluk mitologi', en: 'Develop keraton towns and recruit 49 mythic creatures' }
      }
    ],
    genre: {
      id: 'Strategi RPG Giliran',
      en: 'Turn-Based Strategy RPG'
    },
    tagline: {
      id: 'Saat kerajaan runtuh, pusaka kuno memanggil para pahlawan Nusantara.',
      en: 'When kingdoms fall, ancient heirlooms summon the heroes of Nusantara.'
    },
    summary: {
      id: 'RPG strategi fantasi berbasis giliran bergaya klasik yang merayakan 7 kerajaan Nusantara, 49 makhluk mitologi, arsitektur keraton, pertempuran papan heksagon, dan musik gamelan.',
      en: 'A turn-based fantasy strategy RPG celebrating 7 Indonesian kingdoms, 49 creatures, royal keraton towns, tactical hex combat, wayang art and gamelan music.'
    },
    features: {
      id: [
        '7 kerajaan dengan 49 makhluk: Majapahit, Pajajaran, Bali Raya, Dayak Borneo, Sriwijaya, Bone & Sulawesi, Alam Gaib',
        '4 kelas pahlawan menampilkan Gajah Mada, Prabu Siliwangi, Laksamana Malahayati, Si Pitung, dan Mpu Tantular',
        '4 aliran ilmu dengan 16 mantra serta 7 Pusaka Langit seperti Keris Mpu Gandring dan Kujang Prabu Siliwangi',
        'Pertempuran taktis heksagon plus pertarungan bos raksasa melawan Batara Kala dan Antaboga',
        'Peta kepulauan hidup, kota keraton, 4 bab ekspansi, dan pergantian bahasa ID/EN instan'
      ],
      en: [
        '7 kingdoms & 49 creatures: Majapahit, Pajajaran, Bali Raya, Dayak Borneo, Sriwijaya, Bone & Sulawesi and Alam Gaib',
        '4 hero classes starring Gajah Mada, Prabu Siliwangi, Laksamana Malahayati, Si Pitung and Mpu Tantular',
        '4 magic schools (16 spells) and 7 Sky Relics including Keris Mpu Gandring and Kujang Prabu Siliwangi',
        'Tactical hexagonal battles plus colossal boss fights against Batara Kala and Antaboga',
        'Living archipelago overworld, keraton towns, 4 expansion chapters and instant ID/EN switching'
      ]
    }
  },
  {
    id: 'tides-of-jagat-raya',
    repo: 'Nusantara-Tides-of-JagatRaya',
    title: 'Nusantara: Tides of Jagat Raya',
    version: 'v2.1.0',
    featured: false,
    bentoSize: 'normal',
    categories: ['strategy-sim'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#0ea5e9',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Nusantara-Tides-of-JagatRaya'),
    releaseUrl: RELEASE('Nusantara-Tides-of-JagatRaya'),
    cover: {
      id: RAW('Nusantara-Tides-of-JagatRaya', 'docs/images/01-title-screen.png'),
      en: RAW('Nusantara-Tides-of-JagatRaya', 'docs/images/01-title-screen.png')
    },
    gallery: [
      {
        url: RAW('Nusantara-Tides-of-JagatRaya', 'docs/images/01-title-screen.png'),
        caption: { id: 'Nusantara: Tides of Jagat Raya — RTS perang kepulauan', en: 'Nusantara: Tides of Jagat Raya — archipelago RTS' }
      },
      {
        url: RAW('Nusantara-Tides-of-JagatRaya', 'docs/images/02-campaign-map.png'),
        caption: { id: 'Kampanye 11 babak dan 4 ekspansi menyatukan Nusantara', en: '11-act campaign and 4 expansions uniting the archipelago' }
      },
      {
        url: RAW('Nusantara-Tides-of-JagatRaya', 'docs/images/03-codex-heroes.png'),
        caption: { id: 'Kodeks pahlawan, pusaka legendaris, dan makhluk mitologi', en: 'Hero codex featuring legendary relics and mythic beasts' }
      },
      {
        url: RAW('Nusantara-Tides-of-JagatRaya', 'docs/images/04-gameplay-stronghold-hud.png'),
        caption: { id: 'Bangun markas, kelola 5 sumber daya, dan kerahkan armada laut', en: 'Build strongholds, harvest 5 resources and deploy naval fleets' }
      }
    ],
    genre: {
      id: 'Strategi Real-Time (RTS) 2D',
      en: '2D Real-Time Strategy (RTS)'
    },
    tagline: {
      id: 'Saat kerajaan, legenda, dan alam gaib Nusantara bertabrakan, hanya satu panji yang akan menyatukan kepulauan.',
      en: 'When kingdoms, legends, and the mystic realm of Nusantara collide, only one banner shall unite the archipelago.'
    },
    summary: {
      id: 'Game RTS 2D perang darat, laut, dan udara di kepulauan Nusantara dengan 5 sumber daya, faksi mitologi, angin muson dinamis, kampanye 11 babak, 4 ekspansi, dan editor peta.',
      en: 'A 2D real-time strategy game of land, naval and air warfare rooted in Indonesian mythology — featuring 5 resources, mythic factions, monsoon winds, an 11-act campaign, 4 expansions and a map editor.'
    },
    features: {
      id: [
        'Bangun markas, kumpulkan 5 sumber daya (pangan, kayu, batu, emas, dupa sakti), dan latih pasukan darat, laut, serta udara',
        'Faksi ikonik: Kerajaan Surya Nusantara, Kerajaan Laut Selatan Nyai Roro Kidul, Pasukan Leak & Rangda, Aliansi Hutan Nusantara',
        'Pahlawan dengan skill tree dan pusaka seperti Keris Mpu Gandring dan Mandau Terbang',
        'Retakan dimensi memunculkan Garuda Purba, Naga Besukih, Buto Ijo, dan bos dunia Batara Kala',
        'Siklus siang-malam, angin muson yang mempercepat kapal, kampanye 11 babak, 4 ekspansi, dan editor peta'
      ],
      en: [
        'Build bases, gather 5 resources (food, timber, stone, gold, sacred incense) and command land, sea & air armies',
        'Factions including Kerajaan Surya Nusantara, Nyai Roro Kidul’s Southern Sea Kingdom, Leak & Rangda and the Forest Alliance',
        'Heroes with skill trees and iconic heirlooms like Keris Mpu Gandring and Mandau Terbang',
        'Dimensional rifts unleashing Garuda Purba, Naga Besukih, Buto Ijo and world boss Batara Kala',
        'Day/night cycles, monsoon wind navigation boosts, 11-act campaign, 4 expansions and full map editor'
      ]
    }
  },
  {
    id: 'si-pitung',
    repo: 'SiPitung',
    title: 'Si Pitung: Legends of Batavia',
    version: 'v1.3.2',
    featured: true,
    bentoSize: 'wide',
    categories: ['openworld-3d', 'action', 'arcade-mp'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#f97316',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('SiPitung'),
    releaseUrl: RELEASE('SiPitung'),
    cover: {
      id: RAW('SiPitung', 'assets/art/hero_keyart.png'),
      en: RAW('SiPitung', 'assets/art/hero_keyart.png')
    },
    gallery: [
      {
        url: RAW('SiPitung', 'assets/art/hero_keyart.png'),
        caption: { id: 'Key art Si Pitung: Legends of Batavia — mythpunk arena FPS 2085', en: 'Si Pitung: Legends of Batavia — 2085 mythpunk arena FPS key art' }
      },
      {
        url: RAW('SiPitung', 'docs/screenshots/01_main_menu.png'),
        caption: { id: 'Menu utama siber-spiritual Batavia 2085', en: 'Cyber-spiritual Batavia 2085 main menu' }
      },
      {
        url: RAW('SiPitung', 'docs/screenshots/02_combat_jakarta_neraka.png'),
        caption: { id: 'Pertempuran FPS serba cepat di Jakarta Neraka dengan gaya silat', en: 'High-speed Silat arena FPS combat in Jakarta Neraka' }
      },
      {
        url: RAW('SiPitung', 'docs/screenshots/03_boss_sang_kala_borobudur.png'),
        caption: { id: 'Duel bos raksasa Sang Kala di Candi Borobudur', en: 'Colossal boss fight against Sang Kala at Borobudur' }
      },
      {
        url: RAW('SiPitung', 'docs/screenshots/04_skill_tree_and_arsenal.png'),
        caption: { id: '9 senjata pusaka dan kekuatan Roh Khodam', en: '9 heirloom weapons and Roh Khodam spirit powers' }
      }
    ],
    genre: {
      id: 'FPS Arena Mythpunk Nusantara',
      en: 'Indonesian Mythpunk Arena FPS'
    },
    tagline: {
      id: 'Jawara Betawi bangkit untuk menghancurkan invasi makhluk gaib.',
      en: 'A Betawi champion rises to shatter a mythological invasion.'
    },
    summary: {
      id: 'Arena FPS serba cepat berlatar 2085. Bangkit bersama Pencak Silat Rawa Belong dan teknologi siber-spiritual untuk memukul mundur invasi makhluk mitologi dengan 9 senjata pusaka, kekuatan Roh Khodam, dan musik gamelan-metal.',
      en: 'A blistering 2085 mythpunk arena FPS. Reborn with Pencak Silat Rawa Belong and cyber-spiritual tech, Si Pitung wields 9 heirloom weapons and captured Roh Khodam powers to a gamelan-metal soundtrack.'
    },
    features: {
      id: [
        'Gerakan silat lincah: double jump, dash Langkah Kilat, seluncur Sapu Tanah, tali Rantai Sabuk, dan Tangkis Pusaka',
        '9 senjata pusaka: Golok Petir, Bedil Pitung, Keris Naga Api, Meriam Majapahit, Sumpit Dayak, Angklung Sonic Cannon, Keris Naga Sasra',
        'Tangkap roh Kuntilanak, Genderuwo, Leak, dan Buto Ijo untuk menggunakan kekuatan Roh Khodam',
        '6 wilayah dari Jakarta Neraka dan Kota Tua Batavia hingga Gunung Bromo dan Candi Borobudur plus 5 bos raksasa',
        'Meteran gaya dari D — WARGA sampai S — LEGENDA BATAVIA, lengkap dengan Story, Co-op Horde online, dan Boss Rush'
      ],
      en: [
        'Acrobatic Silat movement: double jump, Langkah Kilat dash, Sapu Tanah slide, Rantai Sabuk grapple and Tangkis Pusaka parry',
        '9 heirloom weapons: Golok Petir, Bedil Pitung, Keris Naga Api, Meriam Majapahit, Sumpit Dayak, Angklung Sonic Cannon & Keris Naga Sasra',
        'Capture Kuntilanak, Genderuwo, Leak and Buto Ijo spirits to unleash Roh Khodam powers',
        '6 realms from Jakarta Neraka and Kota Tua Batavia to Mount Bromo and Borobudur with 5 giant bosses',
        'Style meter from D — WARGA to S — LEGENDA BATAVIA, gamelan-metal soundtrack, Campaign, online Co-op Horde and Boss Rush'
      ]
    }
  },
  {
    id: 'game-machine',
    repo: 'GameMachine',
    title: 'Game Machine',
    version: 'v2.1.0',
    featured: true,
    bentoSize: 'normal',
    categories: ['arcade-mp', 'openworld-3d'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#8b5cf6',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('GameMachine'),
    releaseUrl: RELEASE('GameMachine'),
    cover: {
      id: RAW('GameMachine', 'docs/screenshots/01-hub-launcher.png'),
      en: RAW('GameMachine', 'docs/screenshots/01-hub-launcher.png')
    },
    gallery: [
      {
        url: RAW('GameMachine', 'docs/screenshots/01-hub-launcher.png'),
        caption: { id: 'Hub 105 game arcade dalam satu mesin interaktif', en: 'All-in-one arcade launcher housing 105 playable games' }
      },
      {
        url: RAW('GameMachine', 'docs/screenshots/02-hub-3d-showcase.png'),
        caption: { id: 'Etalase kabinet arcade 3D dengan skin yang bisa dikustomisasi', en: '3D arcade cabinet showcase with customizable skins' }
      },
      {
        url: RAW('GameMachine', 'docs/screenshots/04-game-neon-muncher.png'),
        caption: { id: 'Arcade klasik neon bergaya retro modern', en: 'Neon classic arcade gameplay' }
      },
      {
        url: RAW('GameMachine', 'docs/screenshots/05-game-sunset-horizon-3d.png'),
        caption: { id: 'Balapan 3D retro Sunset Horizon', en: 'Sunset Horizon 3D retro racing' }
      },
      {
        url: RAW('GameMachine', 'docs/screenshots/06-game-poly-fighters-3d.png'),
        caption: { id: 'Pertarungan 3D dengan dukungan rollback netplay online', en: '3D fighting action with online rollback netplay' }
      }
    ],
    genre: {
      id: 'Koleksi 105 Game Arcade',
      en: '105-Game Arcade Collection'
    },
    tagline: {
      id: '100 legenda arcade. Satu mesin. Seru tanpa henti.',
      en: '100 Arcade Legends. One Machine. Endless Fun.'
    },
    summary: {
      id: 'Koleksi raksasa berisi 100 game arcade plus 5 mod resmi dalam satu mesin — dari labirin retro dan beat ’em up hingga balapan 3D, fighting rollback netplay, turnamen esports, dan workshop mod.',
      en: 'A massive all-in-one arcade suite packing 100 games plus 5 official mods — spanning classic mazes and beat ’em ups to 3D racing, rollback-netplay 3D fighters, esports tournaments and a mods workshop.'
    },
    features: {
      id: [
        '100 game arcade + 5 mod resmi — total 105 game yang langsung bisa dimainkan',
        '6 kategori: Arcade Klasik, Beat ’em Up, Pertarungan, Run & Gun, Balapan 3D, serta Light Gun & Rail 3D',
        'Banyak game mendukung multiplayer 2 pemain lokal',
        'Netplay online dengan rollback untuk game pertarungan 3D',
        'Papan skor, turnamen esports, skin kabinet, workshop mod, serta dwibahasa ID & EN'
      ],
      en: [
        '100 arcade titles plus 5 official mods — 105 playable games in a single package',
        '6 genres: Classic Arcade, Beat ’em Up, Fighting, Run & Gun, 3D Racing and 3D Light Gun & Rail',
        'Extensive 2-player local multiplayer support',
        'Online rollback netplay engineered for the 3D fighting titles',
        'Leaderboards, esports tournaments, cabinet skins, mods workshop and ID/EN localization'
      ]
    }
  },
  {
    id: 'nusantara-colossi',
    repo: 'Nusantara.Colossi',
    title: 'Nusantara Colossi',
    version: 'v0.4.0',
    featured: true,
    bentoSize: 'normal',
    categories: ['openworld-3d', 'action'],
    platforms: ['Windows', 'Linux', 'macOS', 'Android'],
    accent: '#38bdf8',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Nusantara.Colossi'),
    releaseUrl: RELEASE('Nusantara.Colossi'),
    cover: {
      id: RAW('Nusantara.Colossi', 'docs/images/title.png'),
      en: RAW('Nusantara.Colossi', 'docs/images/title.png')
    },
    gallery: [
      {
        url: RAW('Nusantara.Colossi', 'docs/images/title.png'),
        caption: { id: 'Nusantara Colossi — berburu 8 Penjaga raksasa di Indonesia 2045', en: 'Nusantara Colossi — hunt 8 ancient Guardians across Indonesia 2045' }
      },
      {
        url: RAW('Nusantara.Colossi', 'docs/images/hunt-bromo.png'),
        caption: { id: 'Memanjat Kerbau Langit di kawasan Gunung Bromo', en: 'Scaling the Sky Buffalo across Mount Bromo' }
      },
      {
        url: RAW('Nusantara.Colossi', 'docs/images/hunt-jakarta.png'),
        caption: { id: 'Menghadapi Gedung Titan di langit Jakarta 2045', en: 'Confronting the Tower Titan in 2045 Jakarta' }
      },
      {
        url: RAW('Nusantara.Colossi', 'docs/images/hunt-rajaampat.png'),
        caption: { id: 'Ekspedisi Penjaga kuno di perairan Raja Ampat', en: 'Ancient Guardian encounter over Raja Ampat' }
      },
      {
        url: RAW('Nusantara.Colossi', 'docs/images/map.png'),
        caption: { id: 'Peta 8 wilayah Nusantara tempat para Penjaga terbangun', en: 'Archipelago map locating all 8 awakened Guardians' }
      }
    ],
    genre: {
      id: 'Aksi-Petualangan Pemburu Raksasa 3D',
      en: '3D Boss-Hunter Action Adventure'
    },
    tagline: {
      id: 'Panjat para Penjaga. Baca denyut intinya. Tenangkan mereka satu per satu.',
      en: 'Climb the Guardians. Read their heartbeat. Lay them to rest.'
    },
    summary: {
      id: 'Berlatar Indonesia 2045 saat AI nasional GARUDA NET membangunkan 8 Penjaga kuno. Bermain sebagai Arka bersama drone GARUDA untuk memanjat tubuh raksasa hidup, membaca denyut inti, dan menenangkan mereka.',
      en: 'Set in an alternate Indonesia, 2045, where the GARUDA NET AI awakens 8 ancient Guardians. Play as Arka with your GARUDA drone to scale living titans, time resonance strikes and lay them to rest.'
    },
    features: {
      id: [
        'Panjat tubuh raksasa yang hidup: genggam, panjat, dan berpindah antaranggota tubuh sambil mengelola stamina',
        'Lepaskan tusukan tepat mengikuti denyut inti untuk serangan resonansi',
        'Drone GARUDA memindai segel, meretas Penjaga mekanis, dan menyebar umpan hologram',
        '8 wilayah dan 8 Penjaga: Kerbau Langit di Bromo, Gedung Titan di Jakarta, Komodo Agung di Flores, Kapal Majapahit di Laut Banda, dan lainnya',
        'Peringkat S/A/B/C, mode Legenda, 3 pohon keahlian, co-op 2–4 pemain LAN, dan versi Android (eksperimental)'
      ],
      en: [
        'Scale living colossi: grip, climb and leap across moving limbs while managing stamina',
        'Time your strike with the core’s heartbeat for a devastating resonance blow',
        'GARUDA companion drone scans seals, hacks mechanical titans and deploys holographic decoys',
        '8 regions and 8 Guardians: Bromo’s Sky Buffalo, Jakarta’s Tower Titan, Flores’ Great Komodo, Banda Sea’s Majapahit Ship and more',
        'S/A/B/C ranks, Legend mode, 3 skill trees, 2–4 player LAN co-op and experimental Android support'
      ]
    }
  },
  {
    id: 'battle-nusantara',
    repo: 'BattleNusantara',
    title: 'Battle of Nusantara',
    version: 'v0.14.0',
    status: 'prototype',
    featured: false,
    bentoSize: 'normal',
    categories: ['strategy-sim', 'arcade-mp'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#10b981',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('BattleNusantara'),
    releaseUrl: RELEASE('BattleNusantara'),
    cover: {
      id: RAW('BattleNusantara', 'docs/screenshots/main-menu.png'),
      en: RAW('BattleNusantara', 'docs/screenshots/main-menu.png')
    },
    gallery: [
      {
        url: RAW('BattleNusantara', 'docs/screenshots/main-menu.png'),
        caption: { id: 'Menu utama Battle of Nusantara — RTS, MOBA & Adventure', en: 'Battle of Nusantara — RTS, MOBA & Adventure main menu' }
      },
      {
        url: RAW('BattleNusantara', 'docs/marketing/01-pengumuman-1600x900.jpg'),
        caption: { id: 'Para pahlawan sejarah dan makhluk legenda Nusantara berhadapan', en: 'Indonesian historical heroes clash with mythic legends' }
      },
      {
        url: RAW('BattleNusantara', 'docs/screenshots/heroes.png'),
        caption: { id: 'Pilihan hero MOBA 5v5: Diponegoro, Pattimura, Si Pitung, Barong vs Rangda & Leak', en: '5v5 MOBA roster: Diponegoro, Pattimura, Si Pitung & Barong vs mythic forces' }
      },
      {
        url: RAW('BattleNusantara', 'docs/screenshots/adventure.png'),
        caption: { id: 'Mode Adventure mencari tiga prasasti kuno', en: 'Adventure mode questing for three ancient inscriptions' }
      },
      {
        url: RAW('BattleNusantara', 'docs/screenshots/jungle-camp.png'),
        caption: { id: 'Tujuh peta dinamis lengkap dengan kamp hutan, cuaca, dan musik gamelan-orkestra', en: 'Seven dynamic maps with jungle camps, weather and gamelan-orchestral music' }
      }
    ],
    genre: {
      id: 'Strategi RTS, MOBA 5v5 & Petualangan',
      en: 'RTS, 5v5 MOBA & Adventure Strategy'
    },
    tagline: {
      id: 'RTS, MOBA, dan petualangan di dunia legenda Indonesia.',
      en: 'RTS, MOBA and adventure in a world of Indonesian legends.'
    },
    summary: {
      id: 'Game strategi bergaya DOTA bertema Nusantara yang memadukan RTS Skirmish, Arena MOBA 5v5, dan mode Adventure mencari prasasti kuno dengan musik gamelan-orkestra dan co-op LAN.',
      en: 'A DOTA-inspired Nusantara strategy game combining RTS Skirmish, 5v5 MOBA Arena and an inscription-hunting Adventure mode, complete with gamelan-orchestral audio and LAN co-op.'
    },
    features: {
      id: [
        'RTS Skirmish: latih pasukan dan penambang, bangun pos pertahanan, dan hancurkan gerbang musuh',
        'MOBA Arena 5v5: Diponegoro, Pattimura, Si Pitung, dan Barong melawan Rangda, Leak, Buto Ijo, Kuntilanak, dan Pocong',
        'Item khas seperti Keris Pusaka dan pertarungan bos Naga Basuki',
        'Mode Adventure: temukan tiga prasasti kuno dan kalahkan bos',
        '7 peta beragam bioma, siang-malam, cuaca dinamis, co-op LAN, akun, dan matchmaking'
      ],
      en: [
        'RTS Skirmish: train armies & mining workers, construct outposts and storm the enemy gate',
        '5v5 MOBA Arena: Diponegoro, Pattimura, Si Pitung & Barong versus Rangda, Leak, Buto Ijo, Kuntilanak & Pocong',
        'Signature items like the Heirloom Keris and the Naga Basuki jungle boss',
        'Adventure mode: recover three ancient inscriptions and vanquish the boss',
        '7 diverse maps with day/night cycles, dynamic weather, LAN co-op, accounts and matchmaking'
      ]
    }
  },
  {
    id: 'petualang-air',
    repo: 'Petualang.Air',
    title: 'Petualang Air',
    version: 'v1.2.0',
    featured: false,
    bentoSize: 'normal',
    categories: ['openworld-3d', 'kids-creative'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#0284c7',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Petualang.Air'),
    releaseUrl: RELEASE('Petualang.Air'),
    cover: {
      id: RAW('Petualang.Air', 'docs/screenshots/main-menu.png'),
      en: RAW('Petualang.Air', 'docs/screenshots/main-menu.png')
    },
    gallery: [
      {
        url: RAW('Petualang.Air', 'docs/screenshots/main-menu.png'),
        caption: { id: 'Petualang Air — menjelajahi perairan Nusantara dengan rakit', en: 'Petualang Air — tranquil Indonesian waterway exploration' }
      },
      {
        url: RAW('Petualang.Air', 'docs/screenshots/gameplay.png'),
        caption: { id: 'Dayung rakit menyusuri perairan penuh refleksi, kupu-kupu, dan teratai', en: 'Paddle across reflective waters teeming with butterflies and lotus blooms' }
      },
      {
        url: RAW('Petualang.Air', 'docs/screenshots/canal-city.png'),
        caption: { id: 'Kanal kota dan pasar terapung tempat barter perlengkapan', en: 'Urban canals and floating market for bartering gear' }
      },
      {
        url: RAW('Petualang.Air', 'docs/screenshots/coral-shallows.png'),
        caption: { id: 'Terumbu karang jernih dengan misi ekologi & artefak budaya', en: 'Crystal coral reefs with ecology missions and cultural artifacts' }
      },
      {
        url: RAW('Petualang.Air', 'docs/screenshots/open-ocean.png'),
        caption: { id: 'Berlayar menuju samudra luas dengan tiga soundtrack orisinal', en: 'Voyage into the open ocean backed by three adaptive soundtracks' }
      }
    ],
    genre: {
      id: 'Eksplorasi Perairan Nusantara',
      en: 'Indonesian Waterway Exploration'
    },
    tagline: {
      id: 'Dari hulu hingga samudra.',
      en: 'From the river’s source to the open ocean.'
    },
    summary: {
      id: 'Petualangan damai mendayung rakit melintasi 6 lingkungan air Nusantara — dari jeram pegunungan, bakau gambut, danau vulkanik, kanal kota, terumbu karang, hingga samudra lepas.',
      en: 'A serene exploration voyage paddling your raft across 6 Indonesian waterways — from mountain rapids and peat mangroves to volcanic lakes, city canals, coral reefs and the open ocean.'
    },
    features: {
      id: [
        '6 lingkungan perairan: jeram pegunungan, bakau gambut, danau vulkanik, kanal kota, karang, dan samudra',
        '12 misi ekologi & budaya, reputasi Sungai Lestari, serta koleksi artefak budaya Nusantara',
        'Pasar terapung untuk barter, 4 pilihan rakit, jaring, lampu, kompas, kelapa, kopi, dan kosmetik batik',
        'Air berpantulan, cuaca dinamis, kupu-kupu, capung, teratai, dan 3 soundtrack orisinal adaptif',
        'Tersedia offline penuh di Windows, Linux, dan macOS'
      ],
      en: [
        '6 distinct waterways: mountain rapids, peat mangroves, volcanic lake, city canals, coral reef and open ocean',
        '12 ecology & culture missions, river-care reputation and collectible cultural artifacts',
        'Floating market bartering, 4 rafts, gear (nets, lamps, compass), coconuts, coffee and batik cosmetics',
        'Reflective water, dynamic weather, butterflies, dragonflies, lotus plants and 3 original adaptive soundtracks',
        'Playable completely offline on Windows, Linux and macOS'
      ]
    }
  },
  {
    id: 'barudak-bogor',
    repo: 'Barudak.Bogor',
    title: 'Barudak Bogor',
    version: 'v0.5.1',
    status: 'early',
    featured: false,
    bentoSize: 'wide',
    categories: ['openworld-3d'],
    platforms: ['Windows', 'Linux', 'macOS', 'Android'],
    accent: '#16a34a',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('Barudak.Bogor'),
    releaseUrl: RELEASE('Barudak.Bogor'),
    cover: {
      id: RAW('Barudak.Bogor', 'docs/images/launch.png'),
      en: RAW('Barudak.Bogor', 'docs/images/launch.png')
    },
    gallery: [
      {
        url: RAW('Barudak.Bogor', 'docs/images/launch.png'),
        caption: { id: 'Barudak Bogor — open-world 40×40 km di Kota Hujan', en: 'Barudak Bogor — 40×40 km open world in the Rain City' }
      },
      {
        url: RAW('Barudak.Bogor', 'assets/art/keyart.jpg'),
        caption: { id: 'Key art Barudak Bogor — hujan asli, angkot hijau, dan humor Sunda', en: 'Barudak Bogor key art — real rain, green angkot and Sundanese humor' }
      },
      {
        url: RAW('Barudak.Bogor', 'docs/images/air-mancur.png'),
        caption: { id: 'Kawasan Air Mancur Bogor dengan landmark kota asli', en: 'Air Mancur district modelled on real Bogor landmarks' }
      },
      {
        url: RAW('Barudak.Bogor', 'docs/images/balai-kota.png'),
        caption: { id: 'Balai Kota & pusat Kota Bogor di antara 46 landmark autentik', en: 'City Hall & central Bogor among 46 authentic landmarks' }
      },
      {
        url: RAW('Barudak.Bogor', 'docs/images/botani-square.png'),
        caption: { id: 'Botani Square — jelajahi jalanan Bogor dengan 13 kendaraan khas', en: 'Botani Square — cruise Bogor streets in 13 iconic local vehicles' }
      }
    ],
    genre: {
      id: 'Open-World 3D di Kota Bogor',
      en: '3D Open-World Game in Bogor City'
    },
    tagline: {
      id: 'Hujanna asli, petualanganna teu aya tungtungna.',
      en: 'The rain is real, the adventure never ends.'
    },
    summary: {
      id: 'Game open-world bergaya GTA seluas 40 × 40 km berlatar Kota Bogor yang asli — lengkap dengan 46 landmark (Tugu Kujang, Istana Bogor, Kebun Raya, Puncak), angkot hijau, hujan deras, dan humor Sunda.',
      en: 'A GTA-style 40 × 40 km open-world game set across real Bogor City — complete with 46 landmarks (Tugu Kujang, Bogor Palace, Botanical Gardens, Puncak), green angkot minibuses, real rain and Sundanese humor.'
    },
    features: {
      id: [
        'Dunia 40 km × 40 km dengan 9 area dari Pusat Kota & Kebun Raya sampai Puncak mengikuti peta Bogor asli',
        '46 landmark terkenal: Tugu Kujang, Istana Bogor, Stasiun Bogor, Sungai Ciliwung, dan jalur rel KRL',
        '13 kendaraan khas: angkot hijau, motor, delman, becak, bajaj, gerobak cilok, mobil tahu bulat, dan lainnya',
        'Cuaca dinamis: gerimis, hujan deras, badai petir, kabut Puncak, sampai mati lampu',
        '5 karakter, 10 misi cerita, 5 akhir cerita, plus aktivitas mancing, ojol, touring Puncak, karaoke dangdut, dan bisnis bandrek',
        'Tersedia untuk desktop dan Android (tahap awal pengembangan)'
      ],
      en: [
        '40 km × 40 km world across 9 areas from central Bogor & Kebun Raya to Puncak following real geography',
        '46 landmarks including Tugu Kujang, Bogor Palace, Bogor Station, Ciliwung River and the KRL railway',
        '13 local vehicles: green angkot, motorbikes, delman, becak, bajaj, cilok carts, tahu bulat vans and more',
        'Dynamic weather: drizzle, tropical downpours, thunderstorms, Puncak fog and power blackouts',
        '5 characters, 10 story missions, 5 endings plus fishing, ride-hailing, Puncak touring, badminton, dangdut karaoke & bandrek business',
        'Available on desktop and Android (early development)'
      ]
    }
  },
  {
    id: 'djancoeg-tournament',
    repo: 'DjancoegTournament',
    title: 'Djancoeg Tournament',
    version: 'v2.3.0',
    featured: false,
    bentoSize: 'normal',
    categories: ['action', 'arcade-mp', 'openworld-3d'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#e11d48',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('DjancoegTournament'),
    releaseUrl: RELEASE('DjancoegTournament'),
    cover: {
      id: RAW('DjancoegTournament', 'docs/screenshots/menu-en.png'),
      en: RAW('DjancoegTournament', 'docs/screenshots/menu-en.png')
    },
    gallery: [
      {
        url: RAW('DjancoegTournament', 'docs/screenshots/menu-en.png'),
        caption: { id: 'Djancoeg Tournament — arena tembak-tembakan multiplayer FPS/TPS', en: 'Djancoeg Tournament — multiplayer FPS/TPS arena shooter' }
      },
      {
        url: RAW('DjancoegTournament', 'assets/art/key-art.png'),
        caption: { id: 'Key art para petarung kocak dari wayang hingga kucing oren', en: 'Chaotic roster key art from wayang heroes to orange cats' }
      },
      {
        url: RAW('DjancoegTournament', 'docs/screenshots/boss-id.png'),
        caption: { id: '6 pertarungan bos dalam kampanye Tur Nusantara 20 tahap', en: '6 boss battles across the 20-stage Tur Nusantara campaign' }
      },
      {
        url: RAW('DjancoegTournament', 'docs/screenshots/creeps-id-pasar-malam.png'),
        caption: { id: 'Arena Pasar Malam yang bisa dihancurkan plus kemunculan Buto Ijo', en: 'Destructible night market arena with surprise Buto Ijo Arena Creeps' }
      },
      {
        url: RAW('DjancoegTournament', 'docs/screenshots/fighters-en.png'),
        caption: { id: '17 petarung dan 10 senjata kocak dari raket nyamuk sampai kipas sate', en: '17 fighters & 10 absurd weapons from mosquito rackets to satay fans' }
      }
    ],
    genre: {
      id: 'Arena Shooter Multiplayer FPS/TPS',
      en: 'Multiplayer Arena Shooter (FPS/TPS)'
    },
    tagline: {
      id: 'Arena pertarungan paling kacau se-Indonesia.',
      en: 'Ultimate Indonesian Chaos Battle Arena.'
    },
    summary: {
      id: 'Arena shooter FPS & TPS hingga 32 pemain di mana tokoh wayang, kang ojol, pocong, dan kucing oren beradu dengan raket nyamuk dan kipas sate — lengkap dengan kampanye Tur Nusantara, editor level, dan Workshop.',
      en: 'A chaotic FPS/TPS arena shooter for up to 32 players where wayang heroes, ojol riders, pocong and orange cats clash at the night market — complete with Tur Nusantara campaign, level editor and Workshop.'
    },
    features: {
      id: [
        'Kampanye Tur Nusantara: 20 tahap lintas Jawa, Sumatra, Kalimantan, Sulawesi, dan Nusa Tenggara dengan 6 bos & narasi Indonesia',
        '5 mode kocak: Tawuran Bebas, Perang Kampung, Raja Warung, Rebutan Gorengan, dan Panjat Pinang',
        '17 petarung, 10 senjata kocak (raket nyamuk hingga kipas sate), dan 7 arena destruktif',
        'Hingga 32 pemain melawan bot, LAN, online dengan master server, atau server sendiri',
        'Editor level di dalam game, modding JSON, dan Workshop online'
      ],
      en: [
        'Tur Nusantara campaign: 20 stages across Java, Sumatra, Borneo, Sulawesi & Nusa Tenggara with 6 bosses and co-op',
        '5 chaotic modes: Tawuran Bebas, Perang Kampung, Raja Warung, Rebutan Gorengan and Panjat Pinang',
        '17 fighters, 10 hilarious weapons (mosquito racket to satay fan) and 7 destructible arenas',
        'Up to 32 players via bots, LAN, online master server or self-hosted dedicated server',
        'In-game level editor, JSON modding and online community Workshop'
      ]
    }
  },
  {
    id: 'happy-cooking',
    repo: 'HappyCooking',
    title: 'Happy Cooking',
    version: 'v1.0.1',
    featured: false,
    bentoSize: 'normal',
    categories: ['kids-creative', 'openworld-3d'],
    platforms: ['Windows', 'Linux', 'macOS', 'Android', 'iOS'],
    accent: '#fb923c',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('HappyCooking'),
    releaseUrl: RELEASE('HappyCooking'),
    cover: {
      id: RAW('HappyCooking', 'docs/screenshots/01-title-id.jpg'),
      en: RAW('HappyCooking', 'docs/screenshots/01-title-en.jpg')
    },
    gallery: [
      {
        url: RAW('HappyCooking', 'docs/screenshots/01-title-id.jpg'),
        caption: { id: 'Happy Cooking — petualangan memasak 3D ceria untuk anak', en: 'Happy Cooking — colorful 3D cooking adventure for kids' }
      },
      {
        url: RAW('HappyCooking', 'docs/screenshots/02-world-map-id.jpg'),
        caption: { id: 'Berlayar ke 6 pulau kuliner dari Nusantara hingga Dessert Wonderland', en: 'Sail between 6 culinary islands from Nusantara to Dessert Wonderland' }
      },
      {
        url: RAW('HappyCooking', 'docs/screenshots/04-kitchen-chop-id.jpg'),
        caption: { id: 'Mini-game memotong, memanggang, mengaduk, dan menghias tanpa gagal', en: 'Touch-friendly chop, grill, stir and decorate cooking mini-games' }
      },
      {
        url: RAW('HappyCooking', 'docs/screenshots/07-restaurant-id.jpg'),
        caption: { id: 'Kelola restoranmu sendiri, berkebun, memancing, dan pelihara 8 hewan lucu', en: 'Run your own restaurant, farm crops, go fishing and raise 8 pets' }
      }
    ],
    genre: {
      id: 'Petualangan Memasak 3D Anak',
      en: '3D Cooking Adventure for Kids'
    },
    tagline: {
      id: 'Petualangan memasak 3D penuh warna untuk anak usia 5–12 tahun.',
      en: 'Colorful 3D Cooking Adventure for Kids aged 5–12.'
    },
    summary: {
      id: 'Berlayar melintasi 6 pulau kuliner untuk memasak 33 resep melalui mini-game ramah anak tanpa takut gagal. Dilengkapi restoran sendiri, kebun, memancing, 8 hewan peliharaan, dan fakta seru tiap masakan.',
      en: 'Sail across 6 culinary islands cooking 33 dishes through joyful, failure-free mini-games. Includes your own restaurant, farming, fishing, 8 bonus pets and fun culinary facts.'
    },
    features: {
      id: [
        '33 resep dari 6 pulau melalui mini-game memotong, memanggang, menuang, mengaduk, dan menghias (tidak ada masakan yang gagal)',
        'Jalankan restoran sendiri untuk melayani tamu',
        'Kebun dengan 12 tanaman, memancing 10 jenis ikan, dan 8 hewan peliharaan dengan bonus spesial',
        '18 misi cerita, 14 trofi, acara musiman termasuk lomba masak 17 Agustus, dan fakta seru tiap hidangan',
        'Hadir lengkap di Windows, Linux, macOS, Android, dan iOS'
      ],
      en: [
        '33 recipes across 6 islands cooked via chop, heat, pour, stir and decorate mini-games (every dish succeeds!)',
        'Manage your own restaurant and serve delighted guests',
        'Farm 12 crops, fish 10 species and collect 8 adorable pets with special bonuses',
        '18 story quests, 14 trophies, seasonal events including a 17 August cook-off and food trivia',
        'Available on Windows, Linux, macOS, Android and iOS'
      ]
    }
  },
  {
    id: 'tarkam-arena',
    repo: 'TarkamArena',
    title: 'Tarkam Arena',
    version: 'v0.2.3',
    featured: false,
    bentoSize: 'normal',
    categories: ['action', 'arcade-mp', 'openworld-3d'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#dc2626',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('TarkamArena'),
    releaseUrl: RELEASE('TarkamArena'),
    cover: {
      id: RAW('TarkamArena', 'assets/ui/keyart.png'),
      en: RAW('TarkamArena', 'assets/ui/keyart.png')
    },
    gallery: [
      {
        url: RAW('TarkamArena', 'assets/ui/keyart.png'),
        caption: { id: 'Tarkam Arena — turnamen pertarungan 3D legendaris Indonesia', en: 'Tarkam Arena — legendary 3D Indonesian fighting tournament' }
      },
      {
        url: RAW('TarkamArena', 'docs/screenshots/04-character-select.png'),
        caption: { id: '51 petarung dari pekerja jalanan, makhluk gaib, satwa, hingga legenda rahasia', en: '51 fighters spanning street professions, spirits, wildlife and secret legends' }
      },
      {
        url: RAW('TarkamArena', 'docs/screenshots/06-fight-pasar-becek.png'),
        caption: { id: 'Pertarungan sengit di arena Pasar Becek', en: 'Intense 3D combat in the Pasar Becek arena' }
      },
      {
        url: RAW('TarkamArena', 'docs/screenshots/10-fight-pantai-selatan.png'),
        caption: { id: 'Duel jurus pamungkas di Pantai Selatan', en: 'Signature jurus pamungkas showdown at Pantai Selatan' }
      },
      {
        url: RAW('TarkamArena', 'docs/screenshots/11-fight-borobudur.png'),
        caption: { id: 'Pertarungan epik berlatar Candi Borobudur', en: 'Epic bout overlooking Borobudur Temple' }
      }
    ],
    genre: {
      id: 'Game Pertarungan 3D',
      en: '3D Fighting Game'
    },
    tagline: {
      id: 'Dari pasar becek sampai dunia gaib, semua petarung punya cerita.',
      en: 'Legendary Fighting Tournament from Indonesia.'
    },
    summary: {
      id: 'Game fighting 3D sejati dari dunia tarkam Indonesia dengan 51 petarung, frame data, air combo, parry, mode Rage, dan 3 jurus pamungkas ber-cut-in di arena ikonik Nusantara.',
      en: 'A true 3D fighting game inspired by Indonesian village tarkam tournaments — packing 51 fighters, frame data, air combos, parries, Rage mode and 3 cut-in signature finishers across iconic arenas.'
    },
    features: {
      id: [
        '51 petarung: profesi jalanan, makhluk gaib (Kuntilanak, Pocong, Leak, Reog…), satwa Nusantara, dan legenda rahasia (Gatotkaca, Si Pitung, Nyi Roro Kidul)',
        'Sistem fighting game sungguhan: frame data, kombo, air combo, bantingan, parry, dan mode Rage',
        'Tiga jurus pamungkas untuk tiap petarung lengkap dengan cut-in sinematik',
        'Arena hidup: Candi Borobudur, Gunung Bromo, Pantai Selatan, Pasar Becek, dan banyak lagi',
        'Mode cerita, turnamen, 2 lawan 2, dan pertandingan online'
      ],
      en: [
        '51 fighters: street workers, mystic spirits (Kuntilanak, Pocong, Leak, Reog…), wildlife and secret legends (Gatotkaca, Si Pitung, Nyi Roro Kidul)',
        'Deep fighting mechanics: frame data, combos, air juggles, throws, parries and Rage mode',
        'Three signature jurus pamungkas finishers per character with cinematic cut-ins',
        'Living Indonesian stages: Borobudur, Mount Bromo, Pantai Selatan, Pasar Becek and more',
        'Story, tournament, 2v2 tag and online multiplayer'
      ]
    }
  },
  {
    id: 'nusantara-fishing-madness',
    repo: 'NusantaraFishingMadness',
    title: 'Nusantara Fishing Madness',
    version: 'v0.3.0-preview.3',
    status: 'preview',
    featured: false,
    bentoSize: 'normal',
    categories: ['openworld-3d', 'arcade-mp'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#0ea5e9',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('NusantaraFishingMadness'),
    releaseUrl: RELEASE('NusantaraFishingMadness', true),
    cover: {
      id: RAW('NusantaraFishingMadness', 'assets/art/launch-voyage.jpg'),
      en: RAW('NusantaraFishingMadness', 'assets/art/launch-voyage.jpg')
    },
    gallery: [
      {
        url: RAW('NusantaraFishingMadness', 'assets/art/launch-voyage.jpg'),
        caption: { id: 'Berlayar keliling Nusantara memburu ikan langka dan bos daerah', en: 'Sail the Indonesian archipelago hunting rare catches and regional bosses' }
      },
      {
        url: RAW('NusantaraFishingMadness', 'assets/art/harbor-keyart.png'),
        caption: { id: 'Dermaga awal dengan 11 karakter dan 6 tingkat perahu', en: 'Starting harbor with 11 playable anglers and 6 boat tiers' }
      },
      {
        url: RAW('NusantaraFishingMadness', 'docs/images/atlas.png'),
        caption: { id: 'Atlas 14 bioma perairan Indonesia dan 44 jenis tangkapan', en: 'Atlas covering 14 regional biomes and 44 unique catches' }
      },
      {
        url: RAW('NusantaraFishingMadness', 'docs/images/biome-ampat.png'),
        caption: { id: 'Bioma Raja Ampat dengan arus, ekologi kedalaman, dan satwa laut', en: 'Raja Ampat biome with live currents and depth ecology' }
      },
      {
        url: RAW('NusantaraFishingMadness', 'docs/images/biome-awan.png'),
        caption: { id: 'Bioma mistis dan 14 bos daerah siap ditaklukkan bersama co-op online', en: 'Mystical waters and 14 regional bosses playable in online co-op' }
      }
    ],
    genre: {
      id: 'Petualangan Memancing 3D',
      en: '3D Fishing Adventure'
    },
    tagline: {
      id: 'Petualangan memancing seru keliling Nusantara.',
      en: 'The ultimate Indonesian fishing adventure.'
    },
    summary: {
      id: 'Berlayar melintasi 14 bioma kepulauan Indonesia, jelajahi pulau di darat dan air, lalu taklukkan 44 tangkapan langka serta 14 bos daerah dengan 11 karakter, 6 tingkat perahu, dan co-op online.',
      en: 'Voyage across 14 Indonesian regional biomes by land and sea, reeling in 44 rare catches and 14 regional bosses with 11 unique characters, 6 boat tiers and online co-op.'
    },
    features: {
      id: [
        '14 bioma daerah dengan arus, ekologi kedalaman, cuaca, dan bahaya laut berbeda',
        '44 jenis ikan dan tangkapan langka plus 14 bos daerah',
        '11 karakter dengan kemampuan unik dan 6 tingkat peningkatan perahu',
        'Perairan, pulau, satwa, cuaca, dan siklus siang-malam yang hidup',
        '14 musik daerah orisinal serta dukungan co-op online (rilis preview)'
      ],
      en: [
        '14 regional biomes with dynamic currents, depth ecology and hazards',
        '44 rare catches and 14 regional aquatic bosses',
        '11 characters with distinct abilities and 6 upgradable boat tiers',
        'Living ocean waves, explorable islands, wildlife, weather and day/night cycle',
        '14 original regional music loops plus online co-op (preview release)'
      ]
    }
  },
  {
    id: 'si-jenggo',
    repo: 'SiJenggo',
    title: 'Si Jenggo — Preman Berhati Malaikat',
    version: 'v0.1.2',
    featured: false,
    bentoSize: 'normal',
    categories: ['action', 'openworld-3d'],
    platforms: ['Windows', 'Linux', 'macOS', 'Android'],
    accent: '#f59e0b',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('SiJenggo'),
    releaseUrl: RELEASE('SiJenggo'),
    cover: {
      id: RAW('SiJenggo', 'docs/screenshots/keyart.png'),
      en: RAW('SiJenggo', 'docs/screenshots/keyart.png')
    },
    gallery: [
      {
        url: RAW('SiJenggo', 'docs/screenshots/keyart.png'),
        caption: { id: 'Si Jenggo — Preman Berhati Malaikat key art', en: 'Si Jenggo — 3D side-scrolling beat ’em up key art' }
      },
      {
        url: RAW('SiJenggo', 'docs/screenshots/01-title.png'),
        caption: { id: 'Layar pembuka Si Jenggo dengan 4 petarung rakyat', en: 'Si Jenggo title screen featuring 4 street champions' }
      },
      {
        url: RAW('SiJenggo', 'docs/screenshots/06-jakarta-street-fight.png'),
        caption: { id: 'Aksi beat ’em up 3D di jalanan Jakarta dengan jurus Silat Betawi', en: '3D street combat in Jakarta powered by Silat Betawi' }
      },
      {
        url: RAW('SiJenggo', 'docs/screenshots/08-boss-bang-kodir.png'),
        caption: { id: 'Pertarungan bos 3 fase di tiap 7 bab cerita', en: 'Three-phase boss battle across each of the 7 story chapters' }
      },
      {
        url: RAW('SiJenggo', 'docs/screenshots/10-pantai-selatan-storm.png'),
        caption: { id: 'Badai Pantai Selatan dan senjata tradisional Nusantara', en: 'Southern Coast storm stage armed with traditional Indonesian weapons' }
      }
    ],
    genre: {
      id: 'Beat ’em Up 3D Side-Scrolling',
      en: '3D Side-Scrolling Beat ’em Up'
    },
    tagline: {
      id: 'Ketika preman terakhir memilih melindungi rakyat, seluruh Garuda Hitam harus tumbang.',
      en: 'When the last thug chooses to protect the people, all of Garuda Hitam must fall.'
    },
    summary: {
      id: 'Beat ’em up 3D side-scrolling berlatar Indonesia dengan 4 petarung rakyat, 7 bab berbos 3 fase, jurus bela diri daerah, senjata tradisional Nusantara, dan co-op lokal, online, maupun partner AI.',
      en: 'A 3D side-scrolling beat ’em up across Indonesia featuring 4 street heroes, 7 chapters with 3-phase bosses, regional martial arts, traditional weapons and local/online/AI co-op.'
    },
    features: {
      id: [
        '4 petarung: Si Jenggo, Bima, Mbak Rani, dan Ustad Ucup',
        '7 bab dari gang kumuh Jakarta hingga kota masa depan, masing-masing ditutup bos 3 fase',
        'Meteran Rage Nusantara dan gaya bela diri daerah (Silat Betawi, Debus Banten, Silat Minang…)',
        'Senjata tradisional: golok, keris, kujang, celurit, rencong, dan mandau',
        'Co-op lokal, online, atau bersama partner AI, dengan mode Story, Arcade, Survival, Boss Rush, dan Challenges (desktop & Android)'
      ],
      en: [
        '4 fighters: Si Jenggo, Bima, Mbak Rani and Ustad Ucup',
        '7 chapters from Jakarta slums to a futuristic city, each featuring a 3-phase boss',
        'Rage Nusantara meter and regional martial arts (Silat Betawi, Debus Banten, Silat Minang…)',
        'Traditional weapons: golok, keris, kujang, celurit, rencong and mandau',
        'Local co-op, online co-op or AI partner across Story, Arcade, Survival, Boss Rush and Challenges on desktop & Android'
      ]
    }
  },
  {
    id: 'our-happy-home',
    repo: 'OurHappyHome',
    title: 'Our Happy Home',
    version: 'v1.4.1',
    featured: false,
    bentoSize: 'normal',
    categories: ['strategy-sim', 'kids-creative', 'openworld-3d'],
    platforms: ['Windows', 'Linux', 'macOS'],
    accent: '#f472b6',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('OurHappyHome'),
    releaseUrl: RELEASE('OurHappyHome'),
    cover: {
      id: RAW('OurHappyHome', 'docs/images/01-main-menu.png'),
      en: RAW('OurHappyHome', 'docs/images/01-main-menu.png')
    },
    gallery: [
      {
        url: RAW('OurHappyHome', 'docs/images/01-main-menu.png'),
        caption: { id: 'Our Happy Home — simulasi kehidupan keluarga Indonesia 3D', en: 'Our Happy Home — heartwarming 3D family life simulation' }
      },
      {
        url: RAW('OurHappyHome', 'docs/images/04-breakfast-together.png'),
        caption: { id: 'Sarapan pagi hangat bersama Ayah, Ibu, Kak Nara, Raka, dan Dinda', en: 'Warm family breakfast with Ayah, Ibu, Kak Nara, Raka and Dinda' }
      },
      {
        url: RAW('OurHappyHome', 'docs/images/07-cooking-minigame.png'),
        caption: { id: 'Mini-game memasak 20 resep termasuk mi goreng, gado-gado, dan martabak manis', en: 'Cooking mini-game featuring 20 recipes including mi goreng, gado-gado & martabak manis' }
      },
      {
        url: RAW('OurHappyHome', 'docs/images/09-build-mode.png'),
        caption: { id: 'Bangun rumah impian dua lantai dengan 40+ perabot interaktif', en: 'Build and decorate a two-story dream home with 40+ interactive furniture items' }
      },
      {
        url: RAW('OurHappyHome', 'docs/images/11-night-thunderstorm.png'),
        caption: { id: 'Cuaca ekstrem dan sistem penyelamatan darurat agar tak ada yang tertinggal', en: 'Dynamic storms and emergency rescue so nobody gets left behind' }
      }
    ],
    genre: {
      id: 'Simulasi Kehidupan Keluarga 3D',
      en: '3D Family Life Simulation'
    },
    tagline: {
      id: 'Setiap hari adalah cerita. Setiap keluarga adalah petualangan.',
      en: 'Every day is a story. Every family is an adventure.'
    },
    summary: {
      id: 'Simulasi kehidupan keluarga 3D yang hangat bersama Ayah, Ibu, Kak Nara, Raka, dan Dinda. Bangun rumah impian, masak 20 resep Nusantara, jelajahi kota, dan lindungi keluarga saat keadaan darurat.',
      en: 'A heartwarming 3D family life sim with Ayah, Ibu, Kak Nara, Raka and Dinda. Expand your dream home, cook 20 Indonesian dishes, explore town and keep everyone safe when emergencies strike.'
    },
    features: {
      id: [
        '5 anggota keluarga otonom dengan kebutuhan, suasana hati, keahlian, dan hubungan saling memengaruhi',
        'Kembangkan rumah dari Rumah Kecil hingga rumah dua lantai dengan 40+ perabot interaktif',
        '20 resep masakan Nusantara (mi goreng, gado-gado, martabak manis) lengkap dengan mini-game memasak',
        'Cuaca dinamis, kejadian acak, dan sistem penyelamatan keadaan darurat',
        'Kota yang bisa dijelajahi (sekolah, supermarket, klinik, pantai, perkemahan, festival kota) plus album kenangan keluarga'
      ],
      en: [
        '5 autonomous family members with individual needs, moods, skills and relationships',
        'Grow from a cozy cottage into a two-story dream home with 40+ interactive furniture pieces',
        '20 recipes including mi goreng, gado-gado and martabak manis with a hands-on cooking mini-game',
        'Dynamic weather, random events and emergency situations with a family rescue system',
        'Explorable town (school, supermarket, clinic, beach, campground, city festival) and a keepsake family album'
      ]
    }
  },
  {
    id: 'bertahan',
    repo: 'bertahan',
    title: 'Bertahan!',
    version: 'v1.1.0',
    featured: false,
    bentoSize: 'normal',
    categories: ['action', 'openworld-3d'],
    platforms: ['Windows', 'Linux', 'macOS', 'Android'],
    accent: '#22c55e',
    creators: 'Syubadubin Studios',
    repoUrl: REPO('bertahan'),
    releaseUrl: RELEASE('bertahan'),
    cover: {
      id: RAW('bertahan', 'docs/images/menu-utama.jpg'),
      en: RAW('bertahan', 'docs/images/menu-utama.jpg')
    },
    gallery: [
      {
        url: RAW('bertahan', 'docs/images/menu-utama.jpg'),
        caption: { id: 'Bertahan! — survival zombie 3D di perkampungan Indonesia', en: 'Bertahan! — third-person 3D zombie survival in an Indonesian village' }
      },
      {
        url: RAW('bertahan', 'docs/images/desa-hidup-1.jpg'),
        caption: { id: 'Kampung Damai yang hidup dengan warga, sawah, dan hewan kampung', en: 'Kampung Damai alive with villagers, rice fields and farm animals' }
      },
      {
        url: RAW('bertahan', 'docs/images/cast-keluarga.png'),
        caption: { id: '6 anggota keluarga pemberani: Bapak, Ibu, Kakak, Ade, Kake, dan Nene', en: '6 playable family heroes: Bapak, Ibu, Kakak, Ade, Kake and Nene' }
      },
      {
        url: RAW('bertahan', 'docs/images/bos.jpg'),
        caption: { id: '8 bos cerita rakyat termasuk Genderuwo, Kuntilanak, dan Dukun Zombi', en: '8 folklore bosses including Genderuwo, Kuntilanak and Zombie Dukun' }
      },
      {
        url: RAW('bertahan', 'docs/images/bos-level-10.jpg'),
        caption: { id: 'Pertempuran puncak di Candi Terlarang', en: 'Final showdown at the Forbidden Temple' }
      }
    ],
    genre: {
      id: 'Survival Zombie Third-Person 3D',
      en: 'Third-Person 3D Zombie Survival'
    },
    tagline: {
      id: 'Bertahanlah. Lindungi keluargamu. Jangan biarkan kampung ini jatuh.',
      en: 'Survive. Protect your family. Defend your village.'
    },
    summary: {
      id: 'Game survival zombie 3D third-person di perkampungan Indonesia. Pilih satu dari 6 anggota keluarga pemberani untuk mempertahankan Kampung Damai dengan senjata lokal unik dari wajan hingga bambu runcing.',
      en: 'A third-person 3D zombie survival game set in an Indonesian village. Pick from 6 brave family members to defend Kampung Damai armed with brooms, frying pans, bambu runcing and Molotovs.'
    },
    features: {
      id: [
        '6 karakter keluarga playable: Bapak, Ibu, Kakak, Ade, Kake, dan Nene',
        'Senjata khas lokal: sapu lidi, wajan, pentungan, bambu runcing, linggis, kampak, pacul, senapan tua, dan bom molotov',
        '10 level dari Gerbang Kampung, sawah, dan pasar lama hingga Candi Terlarang',
        '8 bos cerita rakyat (Genderuwo, Kuntilanak, Dukun Zombi…), 13 jenis zombie, dan 6 musuh spesial',
        'Kampung ramai dengan warga dan hewan — tersedia juga di Android'
      ],
      en: [
        '6 playable family members: Bapak, Ibu, Kakak, Ade, Kake and Nene',
        'Iconic improvised & classic weapons: broom, frying pan, bambu runcing, crowbar, hoe, old rifle and Molotov bombs',
        '10 levels spanning rice fields and old markets to the Forbidden Temple',
        '8 folklore bosses (Genderuwo, Kuntilanak, Zombie Dukun…), 13 zombie types and 6 special enemies',
        'Lively village full of residents and animals — available on desktop and Android'
      ]
    }
  }
];
