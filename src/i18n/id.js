// Bahasa Indonesia. Untuk bahasa baru, salin file ini, terjemahkan, lalu daftarkan di src/i18n/index.jsx.

export default {
  label: 'ID',
  name: 'Bahasa Indonesia',
  htmlLang: 'id',

  meta: {
    title: 'Fadhil Nugraha · Full Stack Developer',
    description:
      'Portofolio Muhamad Fadhil Nugraha, full stack developer di Jakarta. Laravel, React, .NET, PostgreSQL, dan Docker.',
  },

  nav: {
    about: 'tentang',
    experience: 'pengalaman',
    projects: 'proyek',
    skills: 'keahlian',
    contact: 'kontak',
    mainLabel: 'Navigasi utama',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    backToTop: 'Kembali ke atas',
    language: 'Bahasa',
  },

  hero: {
    intro:
      'Saya mengerjakan aplikasi web dari ujung ke ujung: API, database, tampilan, sampai deployment. Sekarang sedang membangun aplikasi layanan ketenagakerjaan di Kemnaker.',
    seeProjects: 'lihat proyek',
    downloadCv: 'unduh CV',
    currentlyAt: 'Sekarang di',
    codeComment: '// halo, terima kasih sudah mampir',
    code: {
      role: 'Full Stack Developer',
      location: 'Jakarta Selatan',
      currently: 'Kemnaker',
      education: 'S1 Sistem Informasi',
    },
  },

  about: {
    command: 'cat tentang.md',
    title: 'Tentang saya',
    photoAlt: 'Foto Muhamad Fadhil Nugraha',
    photoMissing: 'public/foto.jpg belum ada',
    paragraphs: [
      'Saya lulusan Sistem Informasi Universitas Pamulang. Mulai dari Java dan PHP, lalu sebagian besar waktu saya sekarang habis di Laravel, React, dan .NET.',
      'Magang di FPT Software membuat saya sempat merasakan peran di luar menulis kode: project management, business analysis, dan DevOps. Dari situ saya terbiasa membaca BRD, menulis user story, dan berdiskusi dengan QA sebelum mulai coding.',
      'Di luar kode, saya juga suka mengerjakan hal visual. Di Kemnaker saya ikut membuat video animasi 3D, flyer, presentasi, dan konten carousel untuk media sosial.',
    ],
    facts: [
      { label: 'pendidikan', value: 'S1 Sistem Informasi, Universitas Pamulang', note: '2021 – 2026' },
      { label: 'ipk', value: '3,58 / 4,00' },
      { label: 'lokasi', value: 'Jakarta Selatan' },
      { label: 'bahasa', value: 'Indonesia (fasih), Inggris (pasif)' },
    ],
  },

  experience: {
    command: 'git log --author=fadhil',
    title: 'Pengalaman kerja',
    head: 'sekarang',
  },

  experiences: {
    kemnaker: {
      period: 'Agu 2026 – sekarang',
      role: 'Perencana Sistem dan Teknologi Informasi',
      org: 'Kementerian Ketenagakerjaan RI',
      unit: 'Direktorat Bina Sistem Pengawasan Ketenagakerjaan, Layanan Pengawasan Ketenagakerjaan dan K3',
      points: [
        'Mengembangkan dan memelihara aplikasi layanan ketenagakerjaan: KNK, PJKNK, dan PTSA Buku Tamu.',
        'Membangun fitur backend dan frontend, REST API, dan integrasi database dengan Laravel, React, dan PostgreSQL.',
        'Men-deploy aplikasi dengan Docker dan Docker Compose, serta menangani debugging dan perbaikan fitur.',
        'Membuat materi edukasi dan publikasi digital: video animasi 3D, presentasi, flyer, dan konten carousel.',
      ],
    },
    fpt: {
      period: 'Apr 2026 – Agu 2026',
      role: 'IT Intern, Program Rotasi',
      org: 'FPT Software Indonesia',
      unit: 'Project Management, Business Analysis, DevOps, Software Development',
      points: [
        'Ikut rotasi di empat peran: Project Management, Business Analysis, DevOps, dan Software Development.',
        'Menyusun BRD, user story, diagram UML, dan perencanaan proyek.',
        'Merancang infrastruktur AWS dan mengimplementasikan Docker.',
        'Bekerja dalam tim Agile dan ikut mengembangkan aplikasi Timesheet Submission.',
      ],
    },
  },

  projectsSection: {
    command: 'ls ~/proyek',
    title: 'Proyek',
    subtitle: 'Aplikasi yang saya kerjakan di Kemnaker, FPT Software, dan untuk skripsi.',
    techLabel: 'Teknologi',
  },

  linkTypes: {
    figma: 'Desain Figma',
    demo: 'Lihat aplikasi',
    repo: 'Source code',
  },

  projects: {
    knk: {
      title: 'Layanan KNK & PJKNK',
      org: 'Kemnaker',
      role: 'Full Stack Developer',
      period: 'Okt 2026 – sekarang',
      summary:
        'Aplikasi untuk mengelola data dan permohonan layanan KNK dan PJKNK di lingkungan pengawasan ketenagakerjaan.',
      points: [
        'Membangun REST API dan fitur backend sesuai tasklist pengembangan.',
        'Mengerjakan alur draft permohonan, daftar dan detail permohonan, pembatalan permohonan, serta data kader.',
        'Memperbaiki fitur, menambah validasi data, dan debugging agar proses bisnis berjalan sesuai kebutuhan.',
        'Menyiapkan database, deployment dengan Docker Compose, dan mengelola kode dengan Git.',
      ],
    },
    ptsa: {
      title: 'PTSA Buku Tamu',
      org: 'Kemnaker',
      role: 'Full Stack Developer',
      period: 'Agu 2026 – Okt 2026',
      summary:
        'Buku tamu digital untuk PTSA. Menggantikan pencatatan tamu manual dan membantu pengelolaan layanan administrasi.',
      points: [
        'Mengerjakan frontend dan backend, lalu menghubungkan REST API dengan database.',
        'Membuat Survei Kepuasan Layanan, dashboard analitik, dan ekspor laporan ke CSV.',
        'Menambahkan unggah bukti pendukung dan validasi formulir, serta memperbaiki bug dari masukan pengguna.',
        'Men-deploy dengan Docker Compose dan mengonfigurasi server.',
      ],
    },
    timesheet: {
      title: 'Timesheet Submission System',
      org: 'FPT Software Indonesia',
      role: 'Full Stack Developer',
      period: 'Apr 2026 – Agu 2026',
      summary: 'Aplikasi internal untuk mencatat dan menyetujui timesheet karyawan secara digital.',
      points: [
        'Membangun modul Master Data, My Timesheet, dan Project Assignment.',
        'Menghubungkan backend ASP.NET Core Web API dengan frontend React dan TypeScript.',
        'Mengelola query dan migrasi database dengan Entity Framework Core di SQL Server.',
        'Memperbaiki bug dari hasil UAT bersama Business Analyst, QA, dan developer lain dalam tim Agile.',
      ],
    },
    skripsi: {
      title: 'Penjadwalan Servis Kendaraan',
      org: 'Skripsi',
      role: 'Developer',
      period: 'Jan 2025 – Agu 2025',
      summary:
        'Sistem booking dan antrean servis kendaraan berbasis web untuk menggantikan antrean manual di Microsoft Excel.',
      points: [
        'Menerapkan algoritma Priority Scheduling dan Shortest Job First (SJF) untuk mengurutkan antrean berdasarkan prioritas dan estimasi waktu pengerjaan.',
        'Membangun booking online, manajemen transaksi, antrean otomatis, dan laporan.',
        'Menjalankan SDLC lengkap: analisis kebutuhan, perancangan UML, implementasi, sampai pengujian Black Box dan UAT.',
      ],
    },
  },

  skillsSection: {
    command: 'cat skills.json',
    title: 'Keahlian',
  },

  // "key" tampil sebagai nama properti di blok kode skills.json.
  skills: [
    { key: 'bahasa', items: ['PHP', 'JavaScript', 'TypeScript', 'C#', 'Java', 'SQL'] },
    { key: 'framework', items: ['Laravel', 'React', 'ASP.NET Core', 'Entity Framework Core', 'CodeIgniter', 'Bootstrap'] },
    { key: 'database', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'Redis'] },
    { key: 'tools', items: ['Docker', 'Docker Compose', 'Nginx', 'Git', 'Azure DevOps', 'AWS', 'VS Code', 'Visual Studio'] },
    { key: 'caraKerja', items: ['Agile', 'BRD', 'User Story', 'UML', 'UAT', 'Black Box Testing'] },
    { key: 'visual', items: ['Animasi 3D', 'Flyer', 'Presentasi', 'Konten Carousel'] },
  ],

  contact: {
    command: './kontak.sh',
    title: 'Mari ngobrol',
    subtitle:
      'Ada proyek, lowongan, atau sekadar mau tanya soal kerjaan saya? Paling cepat lewat WhatsApp atau email.',
    copy: 'salin',
    copied: 'tersalin ✓',
    chatWhatsapp: 'chat di WhatsApp',
    whatsappMessage: 'Halo Fadhil, saya melihat portofolio kamu dan ingin ngobrol.',
    builtWith: 'dibuat dengan React + Vite',
  },
}
