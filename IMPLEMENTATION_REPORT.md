# Laporan Penggantian Konten — Nikola Saputra

## Ringkasan
Project SAL PORTO dipakai sebagai master. Struktur React, routing, komponen, stylesheet, tipografi, layout, tema, animasi, dan interaksi template dipertahankan. Penggantian dilakukan pada data profil, narasi, pengalaman, proyek, kontak, foto, CV, sertifikat, serta metadata.

## Konten yang diganti
- Identitas Nikola Saputra dan positioning Senior IT.
- Pendidikan Universitas Negeri Makassar, Pendidikan Teknik Informatika dan Komputer, IPK 3,89/4,00, Cum Laude.
- Pengalaman BPS Kabupaten Maros, Dinas Pemuda dan Olahraga Kota Makassar, dan SMKN 2 Makassar berdasarkan CV.
- Proyek BPS Maros Data Center, Digital Library, Attendance Application, dan NIKOLAPLAY beserta demo URL yang tercantum dalam CV.
- Kontak email, LinkedIn, GitHub, Instagram, dan website pribadi berdasarkan CV dan profil GitHub publik.
- CV dan dokumen sertifikat/publikasi dari arsip yang diberikan.

## Foto
- Foto formal: `public/images/nikola-portrait.jpg`.
- Foto kostum Spider-Man: `public/images/nikola-spiderman.jpg`.
- Mekanisme reveal/spotlight hover SAL PORTO tetap digunakan. Foto Spider-Man asli yang tersedia di arsip dipakai, bukan hasil generasi AI.

## Dokumen
- CV utama: `public/resume/Nikola-Saputra-CV.pdf`.
- Sertifikat dan dokumen pendukung: `public/certificates/`.
- Indeks sertifikat dikelompokkan per kategori: `/certificates/`.

## File utama yang diperbarui
- `src/data/mockData.js`
- `src/pages/AboutPage.jsx`
- `src/pages/ContactPage.jsx`
- `src/pages/admin/AdminDashboardPage.jsx` (placeholder contoh)
- `src/components/biography/BiographyBento.jsx`
- `src/components/hero/HeroVisual3D.jsx`
- `src/components/layout/Header.jsx`
- `src/components/layout/Footer.jsx`
- `src/components/experience/ExperienceTools.jsx`
- `src/components/ui/LoadingScreen.jsx`
- `src/lib/sanityClient.js`
- `src/lib/supabaseClient.js`
- `src/sanity/schemas/experience.js`
- `src/sanity/schemas/project.js`
- `index.html`, `package.json`, `package-lock.json`, `README.md`
- Aset `public/images/`, `public/certificates/`, dan `public/resume/`.

## Pemeriksaan
- Parsing sintaks seluruh file JS/JSX: lulus.
- Resolusi import relatif dan alias: lulus.
- Pemeriksaan path aset statis yang direferensikan: tidak ditemukan aset hilang.
- Audit identitas SAL pada source executable: tidak ditemukan nama/email/username SAL yang tertinggal.
- URL profil GitHub: dapat dibuka dan menampilkan profil NIKOLASAPUTRA.
- LinkedIn, Instagram, website pribadi, dan demo proyek diambil dari CV/profil GitHub. Pemeriksa web tidak dapat membuka sebagian URL eksternal tersebut, sehingga status respons HTTP-nya belum dapat dipastikan di sesi ini.

## Catatan build
Build production belum dapat dinyatakan lulus. Instalasi dependency melalui `npm install` mengalami timeout; `npm ci --offline` juga terhenti karena paket `zod-validation-error` tidak tersedia di cache lokal. Akibatnya executable Vite tidak tersedia dengan benar dan `npm run build` gagal pada pemanggilan Vite, bukan karena diagnostic sintaks JS/JSX. Jalankan `npm install` pada lingkungan dengan akses registry npm, lalu `npm run build` sebelum deploy.

## Menjalankan project
```bash
npm install
npm run dev
npm run build
```
