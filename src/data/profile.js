// Data yang sama di semua bahasa: kontak, link, foto, dan tech stack.
// Teks yang diterjemahkan ada di src/i18n/<bahasa>.js.

export const profile = {
  name: 'Muhamad Fadhil Nugraha',
  email: 'mhmdfadhilngrh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fadhil-nugraha',
  linkedinLabel: 'in/fadhil-nugraha',
  github: 'https://github.com/nuga46',
  githubLabel: 'nuga46',
  // Nomor WhatsApp format internasional tanpa "+" dan tanpa angka 0 di depan.
  whatsapp: '6285174060603',
  whatsappLabel: '0851-7406-0603',
  // Taruh file-nya di folder public/ dengan nama yang sama.
  photo: '/foto.jpg',
  cv: '/cv-fadhil-nugraha.pdf',
  // Nama file yang diterima orang saat mengunduh CV.
  cvFileName: 'CV Muhamad Fadhil Nugraha.pdf',
  // Teks yang bergantian diketik di hero.
  taglines: ['full stack developer', 'laravel + react', 'asp.net core + sql server', 'docker compose up -d'],
  heroStack: ['Laravel', 'React', '.NET', 'PostgreSQL', 'Docker'],
}

// Urutan section di halaman. Label menu diambil dari file bahasa (nav).
export const sections = ['about', 'experience', 'projects', 'skills', 'contact']

// Urutan pengalaman kerja. Teksnya ada di file bahasa (experiences.<id>).
export const experienceMeta = [{ id: 'kemnaker', current: true }, { id: 'fpt' }]

// Urutan proyek, stack, dan link. Teksnya ada di file bahasa (projects.<id>).
// Jenis link yang tersedia: figma, demo, repo (labelnya ada di file bahasa: linkTypes).
// Contoh: links: [{ type: 'demo', href: 'https://...' }]
export const projectMeta = [
  {
    id: 'knk',
    stack: ['Laravel', 'PHP', 'PostgreSQL', 'Redis', 'Docker'],
    links: [],
  },
  {
    id: 'ptsa',
    stack: ['Laravel', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    links: [],
  },
  {
    id: 'timesheet',
    stack: ['.NET 10', 'ASP.NET Core', 'React', 'TypeScript', 'SQL Server', 'EF Core', 'Docker', 'Azure DevOps'],
    links: [
      {
        type: 'figma',
        href: 'https://www.figma.com/design/z7CMbZlCbO4LvKYAzvux6A/Timesheet-Submission?node-id=159-1053',
      },
    ],
  },
  {
    id: 'skripsi',
    stack: ['PHP', 'MySQL', 'CSS', 'XAMPP', 'UML'],
    links: [],
  },
]
