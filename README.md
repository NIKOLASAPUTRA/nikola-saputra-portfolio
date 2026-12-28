# Nikola Saputra — Portfolio

Portfolio Nikola Saputra berbasis template SAL PORTO. Struktur komponen, layout, animasi, tema, dan sistem routing template dipertahankan; konten, identitas, foto, CV, sertifikat, pengalaman, dan proyek diganti berdasarkan berkas sumber Nikola.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
npm run preview
```

## Konten

- Profil: Nikola Saputra — Pendidikan Teknik Informatika dan Komputer, Universitas Negeri Makassar, IPK 3,89/4,00, Cum Laude.
- CV: `public/resume/Nikola-Saputra-CV.pdf`
- Sertifikat dan publikasi: `public/certificates/`
- Foto formal: `public/images/nikola-portrait.jpg`
- Foto Spider-Man: `public/images/nikola-spiderman.jpg`
- Proyek: BPS Maros Data Center, Digital Library, Attendance Application, dan NIKOLAPLAY.

## Catatan integrasi

Konten lokal tersedia melalui `src/data/mockData.js`. Sanity bersifat opsional dan hanya aktif jika variabel lingkungan proyek diisi. Jangan menaruh token tulis Sanity di source code atau variabel `VITE_*` yang dikirim ke browser.
