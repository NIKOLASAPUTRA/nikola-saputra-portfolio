/**
 * Portfolio content for Nikola Saputra.
 * Facts are sourced from the supplied CV and project assets.
 */
export const mockProjects = [
  {
    id: 'bps-maros-data-center', slug: 'bps-maros-data-center',
    title: 'BPS Maros Data Center', headline: 'A web-based statistical data management workspace.',
    category: 'web-development', categoryLabel: 'Web Application', year: 2026,
    role: 'Developer', projectType: 'Web Application',
    summary: 'Dashboard pengelolaan data statistik berbasis web dengan formulir dinamis, tabel, alur impor Excel, serta akses berbasis peran.',
    coverImage: '/images/projects/project-data-center.svg', featured: true,
    prototypeUrl: 'https://bps-maros-data-center.vercel.app/',
    tools: ['React', 'TypeScript', 'Vite', 'Supabase', 'Vercel'],
    tags: ['React', 'TypeScript', 'Supabase', 'Data Management'],
    scopes: ['Web Application', 'Database Integration', 'Dynamic Forms'],
    gallery: [{id:'bpsdc-1',title:'BPS Maros Data Center',category:'Project Preview',caption:'Dashboard pengelolaan data statistik.',src:'/images/projects/project-data-center.svg'}],
    sections: [{title:'Overview',content:'Dashboard pengelolaan data statistik berbasis web dengan formulir dan tabel dinamis, alur impor Excel, serta akses berbasis peran.'}]
  },
  {
    id: 'digital-library', slug: 'digital-library',
    title: 'Digital Library', headline: 'Digital book catalogue and PDF access platform.',
    category: 'web-development', categoryLabel: 'Web Application', year: 2026,
    role: 'Developer', projectType: 'Web Application',
    summary: 'Platform perpustakaan digital untuk katalog buku dan akses dokumen PDF.',
    coverImage: '/images/projects/project-library.svg', featured: true,
    prototypeUrl: 'https://bpsperpustakaankabmaros.vercel.app/',
    tools: ['React', 'Vite', 'Supabase Storage', 'Vercel'],
    tags: ['React', 'Vite', 'Supabase Storage'],
    scopes: ['Digital Library', 'Document Access'],
    gallery: [{id:'library-1',title:'Digital Library',category:'Project Preview',caption:'Katalog buku digital dan akses PDF.',src:'/images/projects/project-library.svg'}],
    sections: [{title:'Overview',content:'Platform katalog buku digital yang menyediakan akses dokumen PDF.'}]
  },
  {
    id: 'attendance-application', slug: 'attendance-application',
    title: 'Attendance Application', headline: 'Employee attendance and check-in tracking.',
    category: 'web-development', categoryLabel: 'Web Application', year: 2026,
    role: 'Developer', projectType: 'Web Application',
    summary: 'Aplikasi berbasis web untuk pencatatan kehadiran pegawai dan pelacakan check-in.',
    coverImage: '/images/projects/project-attendance.svg', featured: true,
    prototypeUrl: 'https://absensi-karyawan-bps-maros.vercel.app/',
    tools: ['Web Development'],
    tags: ['Attendance', 'Check-in', 'Web Application'],
    scopes: ['Attendance Tracking'],
    gallery: [{id:'attendance-1',title:'Attendance Application',category:'Project Preview',caption:'Sistem pencatatan kehadiran pegawai.',src:'/images/projects/project-attendance.svg'}],
    sections: [{title:'Overview',content:'Sistem berbasis web untuk pencatatan kehadiran pegawai dan pelacakan check-in.'}]
  },
  {
    id: 'nikolaplay', slug: 'nikolaplay',
    title: 'NIKOLAPLAY', headline: 'A personal browser arcade with eight mini-games.',
    category: 'web-development', categoryLabel: 'Web Application', year: 2026,
    role: 'Developer', projectType: 'Personal Project',
    summary: 'Arcade browser personal yang memuat delapan mini-game, dibangun menggunakan HTML5, CSS3, JavaScript, dan Local Storage.',
    coverImage: '/images/projects/project-nikolaplay.svg', featured: true,
    prototypeUrl: 'https://nikolaplay.vercel.app/',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Mini Games'],
    scopes: ['Browser Game', 'Front-End Development'],
    gallery: [{id:'nikolaplay-1',title:'NIKOLAPLAY',category:'Project Preview',caption:'Personal browser arcade dengan delapan mini-game.',src:'/images/projects/project-nikolaplay.svg'}],
    sections: [{title:'Overview',content:'Arcade browser personal dengan delapan mini-game dan penyimpanan lokal menggunakan Local Storage.'}]
  }
];

export const mockExperiences = [
  {
    id: 'bps-maros',
    role: 'IT / Data Management & Web Developer Intern',
    organization: 'BPS Kabupaten Maros',
    period: 'Oktober 2026 — Maret 2027',
    type: 'Internship', isCurrent: true, logo: '/images/brand-bps.svg',
    jobdesk: [
      'Mendukung pemeliharaan aplikasi web internal.',
      'Mendukung alur impor data melalui Excel dan pengujian Website Pelayanan Petugas.',
      'Membantu pemeliharaan Data Center serta alur kerja data statistik.'
    ],
    tools: ['React', 'TypeScript', 'Vite', 'Supabase', 'Excel'],
    images: [], description: 'Mendukung pemeliharaan aplikasi web internal, alur impor data Excel, pengujian Website Pelayanan Petugas, Data Center, dan alur kerja data statistik.'
  },
  {
    id: 'dispora-makassar',
    role: 'Graphic Design / Multimedia Intern',
    organization: 'Dinas Pemuda dan Olahraga Kota Makassar',
    period: '2025 · 3 bulan', type: 'Internship', isCurrent: false,
    logo: '/images/brand-dispora.svg',
    jobdesk: ['Membuat materi desain grafis dan multimedia untuk komunikasi institusi serta media sosial.'],
    tools: ['Graphic Design', 'Multimedia'], images: [],
    description: 'Membuat materi desain grafis dan multimedia untuk komunikasi institusi dan media sosial.'
  },
  {
    id: 'smkn2-makassar',
    role: 'Teaching Assistant',
    organization: 'SMKN 2 Makassar',
    period: '2026', type: 'Teaching', isCurrent: false,
    logo: '/images/brand-smk.svg',
    jobdesk: ['Mendampingi pembelajaran Informatika, praktik komputer, dan kegiatan dasar jaringan komputer.'],
    tools: ['Informatics', 'Computer Practice', 'Basic Networking'], images: [],
    description: 'Mendampingi pembelajaran Informatika, praktik komputer, dan kegiatan dasar jaringan komputer.'
  }
];
