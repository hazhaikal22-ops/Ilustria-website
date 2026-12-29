import { PageId, PageStyle, SiteConfig } from '../types';

export const STORAGE_KEY = 'ilustria_site_config_v1';

const BASE_PAGE_STYLE: PageStyle = {
  bgColor: '',
  headingColor: '',
  accentColor: '',
  textColor: '',
  textAlign: 'left',
  mediaPosition: 'right',
  heroLayout: 'text-left',
  mascotScale: 1,
  mascotOffsetY: 0,
  spacing: 'normal',
  sectionOrder: [],
};

export const DEFAULT_PAGE_STYLES: Record<PageId, PageStyle> = {
  home: { ...BASE_PAGE_STYLE, heroLayout: 'text-left', mediaPosition: 'right' },
  menu: { ...BASE_PAGE_STYLE },
  kenali: { ...BASE_PAGE_STYLE, sectionOrder: ['definisi', 'fungsi', 'ciri', 'jenis'] },
  pembelajaran: { ...BASE_PAGE_STYLE, mediaPosition: 'right' },
  tutorial: {
    ...BASE_PAGE_STYLE,
    mediaPosition: 'left',
    sectionOrder: ['video', 'nota', 'langkah'],
  },
  kuiz: { ...BASE_PAGE_STYLE },
  galeri: { ...BASE_PAGE_STYLE },
  tentang: {
    ...BASE_PAGE_STYLE,
    mediaPosition: 'left',
    sectionOrder: ['profil', 'falsafah', 'galeri', 'tujuan'],
  },
};

export const DEFAULT_CONFIG: SiteConfig = {
  brandName: 'ILUSTRIA',
  subjectLine: 'Pendidikan Seni Visual · Tingkatan 4 · Seni Halus – Ilustrasi',
  colors: {
    navy: '#07172F',
    deepNavy: '#061126',
    red: '#D71935',
    yellow: '#FFC629',
    blue: '#168DE2',
    lightBlue: '#48B9F5',
    cream: '#FFF1D6',
    white: '#FFFFFF',
    text: '#14223A',
    orange: '#FF6A13',
  },
  images: {
    heroBg: '/assets/aistudio/c0aed4b2-e0f7-40b6-970f-7498ba16b394_50be7cc1.png',
    mascotHero: '/assets/mascot/mascot-hero.png',
    mascotFront: '/assets/mascot/mascot-front.png',
    mascotAr: '/assets/mascot/mascot-ar.png',
    mascotBust: '/assets/mascot/mascot-bust.png',
    mascotAlert: '/assets/mascot/mascot-alert.png',
    mascotSheet: '/assets/aistudio/ilustria-mascot_3edc38a9.webp',
  },
  navLabels: {
    home: 'ILUSTRIA',
    menu: 'MENU',
    kenali: 'KENALI ILUSTRASI',
    pembelajaran: 'PEMBELAJARAN',
    tutorial: 'TUTORIAL',
    kuiz: 'KUIZ',
    galeri: 'GALERI',
    tentang: 'TENTANG SAYA',
  },
  pageStyles: DEFAULT_PAGE_STYLES,
  pageHeadings: {
    menu: {
      eyebrow: 'Peta Pembelajaran Digital · Tingkatan 4',
      titlePrefix: 'MENU',
      titleHighlight: 'ILUSTRIA',
      description:
        'Pilih mana-mana panel komik geometri di bawah untuk memulakan penerokaan dunia ilustrasi dan Kit AR mengikut langkah kamu sendiri.',
    },
    kenali: {
      eyebrow: 'Bahagian 01 · Pengenalan Asas',
      titlePrefix: 'KENALI',
      titleHighlight: 'ILUSTRASI',
      description: 'Kenali definisi, fungsi, ciri-ciri serta jenis ilustrasi secara interaktif.',
    },
    pembelajaran: {
      eyebrow: 'Bahagian 02 · Modul Pembelajaran Visual',
      titlePrefix: 'PEMBELAJARAN',
      titleHighlight: 'INTERAKTIF',
      description:
        'Teroka setiap panel topik di bawah. Klik pada tajuk topik untuk membuka nota ringkas, contoh visual dan isi penting.',
    },
    tutorial: {
      eyebrow: 'Bahagian 03 · Manual Digital Interaktif',
      titlePrefix: 'TUTORIAL',
      titleHighlight: 'KIT AR',
      description:
        'Tonton video demonstrasi serta ikuti 6 langkah panduan interaktif ini bersama Penjaga Geometri untuk menggunakan Kit AR Ilustrasi dengan betul.',
    },
    kuiz: {
      eyebrow: 'Bahagian 04 · Penilaian Kendiri',
      titlePrefix: 'KUIZ',
      titleHighlight: 'ILUSTRIA',
      description: 'Uji kefahaman keseluruhan kamu dan lihat skor segera.',
    },
    tentang: {
      eyebrow: 'Bahagian 07 · Profil Pembangun',
      titlePrefix: 'TENTANG',
      titleHighlight: 'SAYA',
      description:
        'Kenali pembangun di sebalik platform ILUSTRIA, perjalanan seni, falsafah serta inspirasi kreatif.',
    },
  },
  menuItems: [
    {
      id: 'kenali',
      num: '01',
      title: 'Kenali Ilustrasi',
      desc: 'Definisi, fungsi, ciri-ciri dan jenis ilustrasi melalui kad interaktif.',
      accent: 'red',
    },
    {
      id: 'pembelajaran',
      num: '02',
      title: 'Pembelajaran',
      desc: 'Nota visual berstruktur, konsep asas, teknik Low Poly dan teknologi AR.',
      accent: 'navy',
    },
    {
      id: 'tutorial',
      num: '03',
      title: 'Tutorial',
      desc: 'Manual 6 langkah interaktif menggunakan Kit AR Ilustrasi bersama maskot.',
      accent: 'yellow',
    },
    {
      id: 'kuiz',
      num: '04',
      title: 'Kuiz',
      desc: 'Uji kefahaman kamu dengan pemarkahan automatik dan maklum balas segera.',
      accent: 'white',
    },
    {
      id: 'galeri',
      num: '05',
      title: 'Galeri',
      desc: 'Koleksi karya ilustrasi berbingkai geometri dengan paparan penuh interaktif.',
      accent: 'deepNavy',
    },
  ],
  hero: {
    titleTop: 'JOM',
    titleHighlight: 'ILUSTRIA!',
    subtitle: 'Teroka dunia ilustrasi dengan cara yang lebih kreatif!',
    description:
      'Kenali konsep, pelajari teknik dan hasilkan karya ilustrasi kamu sendiri melalui pengalaman pembelajaran digital yang menyeronokkan.',
    ctaLabel: 'MULA BELAJAR',
    secondaryCtaLabel: 'LIHAT MENU',
  },
  curriculum: {
    sk: '',
    sp: '',
    objektif: '',
    kriteria: '',
  },
  kenali: {
    definitionTitle: 'Apakah Maksud Ilustrasi?',
    definitionText:
      'Ilustrasi ialah karya visual yang dihasilkan melalui lakaran, lukisan, catan atau grafik digital untuk menerangkan, menghuraikan atau menguatkan sesuatu idea, cerita dan maklumat. Dalam bahasa mudah, ilustrasi membantu kita "melihat" maksud di sebalik perkataan dengan lebih cepat dan menarik.',
    functions: [
      {
        id: 'fn-1',
        title: 'Menyampaikan Maklumat',
        description:
          'Memudahkan pembaca memahami fakta kompleks melalui visual ringkas seperti rajah, carta bergambar dan infografik.',
        accent: 'blue',
      },
      {
        id: 'fn-2',
        title: 'Menceritakan Kisah',
        description:
          'Menghidupkan watak, latar dan jalan cerita dalam buku cerita, novel grafik, komik dan animasi.',
        accent: 'red',
      },
      {
        id: 'fn-3',
        title: 'Membangkitkan Emosi',
        description:
          'Pilihan warna, rupa bentuk dan ekspresi wajah membantu menzahirkan perasaan gembira, suspen, kagum atau tenang.',
        accent: 'yellow',
      },
      {
        id: 'fn-4',
        title: 'Menarik Perhatian',
        description:
          'Visual yang berani dan unik menjadikan poster, kulit buku serta bahan pembelajaran lebih mudah diingati.',
        accent: 'navy',
      },
    ],
    characteristics: [
      {
        id: 'ch-1',
        title: 'Jelas & Mudah Difahami',
        description: 'Mesej utama dapat ditangkap dalam beberapa saat sahaja tanpa teks yang panjang.',
        accent: 'red',
      },
      {
        id: 'ch-2',
        title: 'Mempunyai Fokus Visual',
        description: 'Menggunakan saiz, kontras warna dan susunan geometri supaya mata tertumpu kepada subjek utama.',
        accent: 'blue',
      },
      {
        id: 'ch-3',
        title: 'Gaya yang Konsisten',
        description: 'Garisan, warna dan bentuk diselaraskan mengikut tema supaya keseluruhan karya tampak padu.',
        accent: 'yellow',
      },
      {
        id: 'ch-4',
        title: 'Sesuai dengan Khalayak',
        description: 'Bahasa visual direka mengikut peringkat umur, minat dan tujuan pembelajaran sasaran.',
        accent: 'navy',
      },
    ],
    types: [
      {
        id: 'type-1',
        category: 'Naratif',
        title: 'Ilustrasi Komik & Watak',
        summary: 'Membina watak asli dan panel cerita yang ekspresif menggunakan rupa, aksi dan dialog ringkas.',
        exampleNote:
          'Contohnya watak maskot Penjaga Geometri yang direka dengan satah poli rendah (low poly) dan warna kontras agar mudah dikenali sebagai identiti ILUSTRIA.',
        imageUrl: '/assets/aistudio/ilustria-mascot_3edc38a9.webp',
        accent: 'red',
      },
      {
        id: 'type-2',
        category: 'Geometri',
        title: 'Ilustrasi Kubisme & Low Poly',
        summary: 'Membina bentuk objek atau potret daripada cantuman satah segi tiga dan poligon bersegi tajam.',
        exampleNote:
          'Pendekatan ini menggabungkan warna hangat dan sejuk untuk menghasilkan kesan ruang, tenaga dan dimensi seolah-olah seni arca 2D.',
        imageUrl: '/assets/aistudio/c0aed4b2-e0f7-40b6-970f-7498ba16b394_50be7cc1.png',
        accent: 'blue',
      },
      {
        id: 'type-3',
        category: 'Maklumat',
        title: 'Ilustrasi Teknikal & Sains',
        summary: 'Menjelaskan bahagian, langkah penggunaan atau proses melalui pandangan berlabel yang kemas.',
        exampleNote:
          'Amat berguna untuk manual penggunaan Kit AR Ilustrasi supaya murid dapat mengikuti setiap langkah dengan tepat.',
        imageUrl: '/assets/mascot/mascot-ar.png',
        accent: 'yellow',
      },
      {
        id: 'type-4',
        category: 'Editorial',
        title: 'Ilustrasi Poster & Kempen',
        summary: 'Menggabungkan tipografi tebal dan imej simbolik untuk menyampaikan mesej kempen atau acara.',
        exampleNote:
          'Tipografi utama diletakkan seimbang bersama imej utama bagi menghasilkan tarikan visual segera seperti kulit komik.',
        imageUrl: '/assets/mascot/mascot-front.png',
        accent: 'navy',
      },
    ],
  },
  learningTopics: [
    {
      id: 'learn-1',
      number: '01',
      title: 'Pengenalan kepada Ilustrasi',
      summary: 'Kenali sejarah ringkas dan peranan ilustrasi dalam kehidupan seharian murid.',
      detail:
        'Ilustrasi bukan sekadar lukisan hiasan. Ia hadir pada kulit buku teks, aplikasi mudah alih, permainan video, papan tanda keselamatan dan risalah kesihatan. Dalam Pendidikan Seni Visual, ilustrasi melatih murid berfikir secara visual dan berkomunikasi dengan berkesan.',
      keyPoints: [
        'Ilustrasi menggabungkan seni halus dengan komunikasi visual.',
        'Setiap karya bermula daripada idea, lakaran awal dan kajian rujukan.',
        'Boleh dihasilkan secara tradisional (pensel, dakwat, cat air) atau digital.',
      ],
      accent: 'red',
      imageUrl: '/assets/mascot/mascot-front.png',
    },
    {
      id: 'learn-2',
      number: '02',
      title: 'Konsep Asas Ilustrasi',
      summary: 'Memahami unsur seni dan prinsip rekaan yang menghidupkan sesuatu karya.',
      detail:
        'Ilustrasi yang kuat bertumpu kepada garisan, rupa, bentuk, jalinan, ruang dan warna. Apabila unsur ini disusun menggunakan prinsip harmoni, kontras, keseimbangan dan penegasan, mesej dapat disampaikan dengan lebih jelas.',
      keyPoints: [
        'Kontras warna membantu subjek utama menonjol daripada latar belakang.',
        'Keseimbangan asimetri memberi tenaga dinamik seperti gaya komik moden.',
        'Titik tumpuan (focal point) memandu pandangan penonton mengikut urutan.',
      ],
      accent: 'blue',
      imageUrl: '/assets/mascot/mascot-bust.png',
    },
    {
      id: 'learn-3',
      number: '03',
      title: 'Fungsi Ilustrasi dalam Komunikasi',
      summary: 'Bagaimana satu imej mampu menggantikan puluhan patah perkataan.',
      detail:
        'Dalam pembelajaran abad ke-21, pelajar lebih cepat mengingati maklumat apabila teks digabungkan dengan imej yang relevan. Ilustrasi membantu menterjemah istilah abstrak menjadi contoh konkrit yang mudah dibayangkan.',
      keyPoints: [
        'Penerangan: menerangkan langkah atau konsep pelajaran.',
        'Naratif: menyokong penceritaan dan pembangunan watak.',
        'Promosi: menarik minat pembaca pada poster atau media digital.',
      ],
      accent: 'yellow',
      imageUrl: '/assets/mascot/mascot-alert.png',
    },
    {
      id: 'learn-4',
      number: '04',
      title: 'Teknik & Pendekatan Ilustrasi',
      summary: 'Bandingkan teknik lakaran bebas, vektor, kubisme dan poli rendah (low poly).',
      detail:
        'Setiap teknik membawa identiti visual tersendiri. Gaya Kubisme dan Low Poly memecahkan bentuk organik kepada satah geometri bersudut tajam, menghasilkan siluet moden yang tegas serta sesuai digandingkan dengan warna primer.',
      keyPoints: [
        'Teknik Garisan & Lorekan: menekankan tekstur dan pencahayaan klasik.',
        'Teknik Digital Vektor: kemas, tajam dan boleh dibesarkan tanpa pecah.',
        'Teknik Low Poly & Kubisme: satah segi tiga berlapis untuk kesan dimensi bertenaga.',
      ],
      accent: 'navy',
      imageUrl: '/assets/aistudio/c0aed4b2-e0f7-40b6-970f-7498ba16b394_50be7cc1.png',
    },
    {
      id: 'learn-5',
      number: '05',
      title: 'Ilustrasi & Teknologi Digital (AR)',
      summary: 'Teroka bagaimana teknologi Realiti Terimbuh (AR) memperluas pengalaman visual 2D ke 3D.',
      detail:
        'Dengan bantuan aplikasi AR yang serasi, lakaran atau kad ilustrasi 2D dapat bertindak sebagai penanda (marker) untuk memaparkan model, animasi atau nota interaktif secara berlapis di skrin peranti.',
      keyPoints: [
        'Menggabungkan karya seni fizikal dengan lapisan maklumat digital.',
        'Membantu murid meneroka sudut pandangan dan struktur bentuk dengan lebih mendalam.',
        'Mencipta pengalaman pembelajaran interaktif yang menyeronokkan di dalam kelas.',
      ],
      accent: 'blue',
      imageUrl: '/assets/mascot/mascot-ar.png',
    },
  ],
  arAppLinkPlaceholder: '',
  arMarkerNote:
    'Nota Penting: Laman ini berfungsi sebagai manual panduan interaktif untuk Kit AR Ilustrasi. Pengimbasan AR sebenar hanya dapat dijalankan melalui aplikasi AR yang serasi dan kad penanda (marker) rasmi yang dibekalkan oleh guru atau pentadbir.',
  tutorialSteps: [
    {
      id: 'step-1',
      stepNumber: 'STEP 01',
      title: 'Kenali Kit AR Ilustrasi',
      summary: 'Fahami setiap komponen yang terdapat dalam Kit AR Ilustrasi sebelum memulakan sesi pembelajaran.',
      instructions: [
        'Semak kad penanda (marker) ilustrasi bercetak yang disediakan di dalam kit.',
        'Pastikan lembaran panduan ringkas dan kertas lakaran berada bersama kamu.',
        'Kenal pasti ikon atau kod rujukan pada setiap kad supaya mudah dipadankan dengan topik pembelajaran.',
      ],
      tip: 'Susun kad AR di atas permukaan meja yang rata, bersih dan tidak berkilat agar imej mudah dilihat.',
      imageUrl: '/assets/mascot/mascot-front.png',
      markerPlaceholderLabel: 'Kandungan penuh Kit AR Ilustrasi',
    },
    {
      id: 'step-2',
      stepNumber: 'STEP 02',
      title: 'Persediaan',
      summary: 'Sediakan peranti, pencahayaan bilik dan aplikasi AR yang ditetapkan oleh guru.',
      instructions: [
        'Pastikan telefon pintar atau tablet mempunyai bateri yang mencukupi dan kamera yang bersih.',
        'Buka aplikasi AR atau pautan pembelajaran rasmi yang dimaklumkan oleh guru.',
        'Pilih ruang meja yang terang dan elakkan pantulan cahaya terus pada kad penanda.',
      ],
      tip: 'Lap lensa kamera dengan kain lembut jika paparan kelihatan kabur atau sukar menumpukan imej.',
      imageUrl: '/assets/mascot/mascot-ar.png',
      markerPlaceholderLabel: 'Persediaan meja dan peranti pembelajaran',
    },
    {
      id: 'step-3',
      stepNumber: 'STEP 03',
      title: 'Imbas Kad AR',
      summary: 'Halakan kamera peranti ke arah kad penanda (marker) ilustrasi secara stabil.',
      instructions: [
        'Letakkan kad penanda menghadap ke atas di tengah-tengah ruang imbasan.',
        'Pegang peranti kira-kira 20 hingga 30 sentimeter dari permukaan kad.',
        'Elakkan menutup bucu kad dengan jari supaya corak penanda dapat dikesan oleh aplikasi AR.',
      ],
      tip: 'Pergerakan tangan yang perlahan membantu aplikasi AR mengunci imej dengan lebih lancar.',
      imageUrl: '/assets/mascot/mascot-alert.png',
      markerPlaceholderLabel: 'Contoh Kad Marker AR',
    },
    {
      id: 'step-4',
      stepNumber: 'STEP 04',
      title: 'Lihat Ilustrasi 3D',
      summary: 'Teroka model atau lapisan visual terimbuh yang muncul apabila aplikasi berjaya mengimbas kad.',
      instructions: [
        'Gerakkan peranti sedikit ke kiri, kanan dan atas untuk meneliti bentuk dari pelbagai sudut.',
        'Perhatikan gabungan warna, satah geometri dan pencahayaan pada visual yang dipaparkan.',
        'Bandingkan perbezaan antara ilustrasi rata (2D) pada kad dengan pengalaman berlapis pada skrin.',
      ],
      tip: 'Catatkan elemen visual paling menarik yang kamu perhatikan untuk dijadikan inspirasi lakaran.',
      imageUrl: '/assets/aistudio/ilustria-mascot_3edc38a9.webp',
      markerPlaceholderLabel: 'Contoh paparan sudut 3D dan helaian pusingan watak',
    },
    {
      id: 'step-5',
      stepNumber: 'STEP 05',
      title: 'Latihan Lakaran & Kuiz',
      summary: 'Gunakan hasil pemerhatian kamu untuk melengkapkan lakaran kreatif dan menguji kefahaman.',
      instructions: [
        'Lakarkan semula satu unsur geometri atau ekspresi watak yang kamu pelajari.',
        'Teruskan ke halaman KUIZ untuk menguji kefahaman kamu dengan pemarkahan automatik.',
        'Bincangkan idea ilustrasi bersama rakan sekelas untuk menambah baik komposisi karya.',
      ],
      tip: 'Tidak perlu lukis dengan sempurna terus—mulakan dengan bentuk asas seperti segi tiga dan bulatan.',
      imageUrl: '/assets/mascot/mascot-bust.png',
      markerPlaceholderLabel: 'Lakaran ilustrasi murid',
    },
    {
      id: 'step-6',
      stepNumber: 'STEP 06',
      title: 'Selesai dan Refleksi',
      summary: 'Lengkapkan refleksi ringkas untuk menilai tahap kefahaman kamu selepas menggunakan Kit AR.',
      instructions: [
        'Jawab soalan refleksi di bawah berdasarkan pengalaman pembelajaran kamu hari ini.',
        'Simpan kad penanda semula ke dalam kotak Kit AR dengan kemas selepas selesai.',
        'Uji kefahaman keseluruhan kamu dengan mencuba halaman KUIZ.',
      ],
      tip: 'Refleksi yang jujur membantu guru menambah baik aktiviti pembelajaran pada masa hadapan.',
      imageUrl: '/assets/mascot/mascot-hero.png',
      markerPlaceholderLabel: 'Hasil akhir karya dan penutupan sesi',
    },
  ],
  tutorialVideos: [],
  quizQuestions: [
    {
      id: 'q-1',
      question: 'Bidang seni manakah yang menjadi fokus utama laman pembelajaran ILUSTRIA?',
      options: [
        'Seni Halus – Ilustrasi',
        'Seni Kraf – Anyaman Buluh',
        'Seni Bina – Lanskap Taman',
        'Seni Muzik – Orkestra Moden',
      ],
      correctIndex: 0,
      explanation: 'ILUSTRIA dibangunkan khusus untuk Pendidikan Seni Visual Tingkatan 4 dalam bidang Seni Halus – Ilustrasi.',
    },
    {
      id: 'q-2',
      question: 'Siapakah watak maskot rasmi yang membimbing murid dalam platform ILUSTRIA?',
      options: [
        'Wira Cat Air',
        'Penjaga Geometri',
        'Raja Pensel',
        'Kapten Vektor',
      ],
      correctIndex: 1,
      explanation: 'Penjaga Geometri ialah watak asli bertemakan Kubisme dan Low Poly yang menjadi identiti visual ILUSTRIA.',
    },
    {
      id: 'q-3',
      question: 'Manakah antara berikut BUKAN ciri ilustrasi yang berkesan?',
      options: [
        'Jelas dan mudah difahami oleh khalayak',
        'Mempunyai fokus visual dan kontras yang baik',
        'Dipenuhi warna rawak tanpa susunan hingga sukar dibaca',
        'Gaya visual yang konsisten mengikut tema',
      ],
      correctIndex: 2,
      explanation: 'Penggunaan warna yang terlalu banyak tanpa kawalan akan menjejaskan kebolehbacaan dan tumpuan visual.',
    },
    {
      id: 'q-4',
      question: 'Apakah langkah pertama sebelum mengimbas kad penanda (marker) dalam Tutorial Kit AR?',
      options: [
        'Terus memadam kamera peranti',
        'Mengenali komponen Kit AR dan membuat persediaan peranti serta pencahayaan',
        'Melipat kad penanda menjadi kapal terbang kertas',
        'Menghantar markah kuiz sebelum belajar',
      ],
      correctIndex: 1,
      explanation: 'Langkah awal ialah mengenali isi kit serta memastikan peranti, aplikasi dan pencahayaan bersedia.',
    },
    {
      id: 'q-5',
      question: 'Bagaimanakah gaya visual Low Poly membentuk sesuatu objek atau watak?',
      options: [
        'Menggunakan kaburan gaussian semata-mata',
        'Menghasilkan cantuman satah poligon dan segi tiga bersudut tajam',
        'Menggunakan tulisan tangan panjang sebagai bentuk utama',
        'Menghilangkan semua garisan sudut dan perbezaan warna',
      ],
      correctIndex: 1,
      explanation: 'Low Poly mencipta ilusi bentuk dan cahaya melalui susunan satah segi tiga serta poligon bersegi.',
    },
    {
      id: 'q-6',
      question: 'Apakah kelebihan menggabungkan ilustrasi dengan corak halftone dalam gaya komik?',
      options: [
        'Menambahkan jalinan visual dan rasa dinamik seolah-olah cetakan komik klasik',
        'Menjadikan fail mustahil dibuka di telefon pintar',
        'Menghilangkan kontras antara tajuk dan latar belakang',
        'Mengurangkan kesesuaian karya untuk murid Tingkatan 4',
      ],
      correctIndex: 0,
      explanation: 'Tekstur halftone memberi kedalaman visual serta menonjolkan nuansa komik-geometrik yang segar.',
    },
  ],
  galleryEyebrow: 'Bahagian 06 · Pameran Visual',
  galleryTitle: 'GALERI KARYA ILUSTRASI',
  galleryDescription:
    'Klik mana-mana bingkai geometri untuk membesarkan karya dan membaca keterangan ringkas.',
  galleryItems: [
    {
      id: 'gal-1',
      title: 'Helaian Reka Bentuk Penjaga Geometri',
      category: 'Watak Asli',
      artist: 'Pasukan ILUSTRIA',
      description: 'Kajian pusingan hadapan, sisi, belakang, 3/4, ekspresi wajah dan aksi utama maskot Penjaga Geometri.',
      imageUrl: '/assets/aistudio/ilustria-mascot_3edc38a9.webp',
      span: 'wide',
      accent: 'navy',
    },
    {
      id: 'gal-2',
      title: 'Aksi Pahlawan Poligon',
      category: 'Low Poly',
      artist: 'Pasukan ILUSTRIA',
      description: 'Potret dinamik maskot dengan kombinasi satah merah, kuning terang, biru elektrik dan biru gelap.',
      imageUrl: '/assets/mascot/mascot-hero.png',
      span: 'tall',
      accent: 'red',
    },
    {
      id: 'gal-3',
      title: 'Panduan Tablet AR',
      category: 'Teknologi AR',
      artist: 'Pasukan ILUSTRIA',
      description: 'Visual pembantu tutorial yang menunjukkan aksi penggunaan tablet interaktif bersama lapisan maklumat digital.',
      imageUrl: '/assets/mascot/mascot-ar.png',
      span: 'normal',
      accent: 'blue',
    },
    {
      id: 'gal-4',
      title: 'Komposisi Latar Kubisme',
      category: 'Latar Komik',
      artist: 'Pasukan ILUSTRIA',
      description: 'Susunan serpihan geometri bersegi dan corak halftone pada tepian bingkai krim untuk mengekalkan ruang bacaan.',
      imageUrl: '/assets/aistudio/c0aed4b2-e0f7-40b6-970f-7498ba16b394_50be7cc1.png',
      span: 'wide',
      accent: 'yellow',
    },
    {
      id: 'gal-5',
      title: 'Kajian Ekspresi Dinamik',
      category: 'Watak Asli',
      artist: 'Pasukan ILUSTRIA',
      description: 'Contoh penggunaan rupa mata bersudut tajam dan simbol visual ringkas untuk menyampaikan reaksi teruja.',
      imageUrl: '/assets/mascot/mascot-alert.png',
      span: 'normal',
      accent: 'red',
    },
    {
      id: 'gal-6',
      title: 'Perincian Topeng & Selendang',
      category: 'Low Poly',
      artist: 'Pasukan ILUSTRIA',
      description: 'Fokus jarak dekat pada pertemuan warna hangat dan sejuk bagi menonjolkan struktur geometri kepala maskot.',
      imageUrl: '/assets/mascot/mascot-bust.png',
      span: 'normal',
      accent: 'blue',
    },
  ],
  about: {
    developerName: 'Hasif Haikal Bin Abdul Kadir',
    institution: 'UiTM Cawangan Selangor, Kampus Puncak Alam',
    program: 'Ijazah Sarjana Muda Pendidikan Seni Visual',
    supervisor: '',
    artInvolvement:
      'Aktif dalam program SULAM (Service Learning Malaysia – University for Society) di Sekolah Menengah melalui Bengkel Seni Canting Batik. Membimbing murid meneroka teknik canting lilin, campuran warna batik serta penghasilan motif flora secara kolaboratif di dalam bengkel seni.',
    artPhilosophy:
      'Bagi saya, seni bukan sekadar menghasilkan objek yang indah untuk dipandang, tetapi jambatan yang menghubungkan emosi, budaya dan teknologi. Apabila warisan seperti batik digandingkan dengan pendekatan ilustrasi moden dan pembelajaran digital, setiap pelajar dapat mengalami seni dengan rasa bangga, dekat dan lebih bermakna.',
    artInspiration:
      'Inspirasi visual saya lahir daripada gabungan irama dan suasana kehidupan harian — kehangatan senja di tepi pantai bersama alunan muzik, permainan bayang cahaya di pentas seni, kekayaan warna batik tradisional Malaysia, serta ketajaman bentuk geometri dalam ilustrasi komik dan Low Poly.',
    profilePhoto:
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_14.30.26__1__06e003da.jpeg',
    galleryPhotos: [
      {
        id: 'ab-photo-1',
        imageUrl:
          '/assets/aistudio/WhatsApp_Image_2026-12-29_at_14.35.15_508dddb1.jpeg',
        caption: 'Program SULAM di Sekolah Menengah — Bengkel Seni Canting Batik bersama murid.',
        objectPosition: 'center',
      },
      {
        id: 'ab-photo-2',
        imageUrl:
          '/assets/aistudio/WhatsApp_Image_2026-12-29_at_14.30.25_7450c24e.jpeg',
        caption: 'Mencari ketenangan, irama muzik dan ilham warna senja di tepi pantai.',
        objectPosition: 'center',
      },
      {
        id: 'ab-photo-3',
        imageUrl:
          '/assets/aistudio/WhatsApp_Image_2026-12-29_at_14.30.26_989c1932.jpeg',
        caption: 'Eksplorasi pencahayaan dramatik dan komposisi bayang sebagai sumber inspirasi visual.',
        objectPosition: 'center',
      },
    ],
    purpose:
      'ILUSTRIA dibangunkan sebagai sumber pembelajaran digital interaktif bagi memperkenalkan konsep ilustrasi serta membimbing murid Tingkatan 4 menggunakan Kit AR Ilustrasi dengan cara yang kreatif, teratur dan menyeronokkan.',
    acknowledgement:
      'Terima kasih kepada pensyarah pembimbing, warga UiTM Puncak Alam, guru-guru dan murid yang terlibat dalam program SULAM Bengkel Seni Canting Batik, serta rakan-rakan seperjuangan yang sentiasa memberi sokongan sepanjang pembangunan laman ini.',
    googleSitesUrl: '',
  },
};
