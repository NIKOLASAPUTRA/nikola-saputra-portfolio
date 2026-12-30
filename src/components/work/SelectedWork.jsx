import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockProjects } from '@/data/mockData';
import './SelectedWork.css';

/**
 * Selected Projects — React adaptation of the project preview-card system
 * from David Heckhoff's portfolio. Project content remains Nikola's own.
 */
const featuredProjects = [
  {
    id: 'bps-maros-data-center',
    title: 'BPS Maros Data Center',
    description: 'Pusat data statistik berbasis web untuk pengelolaan tabel, formulir dinamis, impor Excel, dan alur kerja berbasis peran.',
  },
  {
    id: 'digital-library',
    title: 'BPS Perpustakaan Kabupaten Maros',
    description: 'Perpustakaan digital untuk menyajikan katalog koleksi dan memudahkan akses informasi serta dokumen publikasi.',
  },
  {
    id: 'attendance-application',
    title: 'Absensi Karyawan BPS Maros',
    description: 'Aplikasi web untuk mendukung pencatatan kehadiran dan pengelolaan aktivitas absensi karyawan.',
  },
  {
    id: 'nikolaplay',
    title: 'NIKOLAPLAY',
    description: 'Arcade browser personal yang menghadirkan kumpulan mini-game dalam satu pengalaman digital.',
  },
].map((item) => ({ ...mockProjects.find((project) => project.id === item.id), ...item }))
  .filter((project) => project.slug && project.coverImage);

export function SelectedWork() {
  return (
    <section id="selected-work" className="section-selected-work-theme" aria-label="Selected Projects">
      <div className="selected-projects-shell container">
        <header className="selected-projects-heading" data-reveal="fade-up">
          <div className="selected-projects-heading-copy">
            <span className="selected-projects-eyebrow">
              <span className="selected-projects-live-dot" />
              SELECTED WORKS · PORTFOLIO NIKOLA SAPUTRA
            </span>
            <h2 className="selected-projects-title font-serif">Selected Projects<span>.</span></h2>
            <p className="selected-projects-intro">
              A selection of digital products and web applications I have built.
            </p>
          </div>
          <Link className="selected-projects-all-link" to="/work">
            Explore all projects <ArrowUpRight size={17} />
          </Link>
        </header>

        <div className="selected-projects-cards">
          {featuredProjects.map((project, index) => (
            <Link
              className="selected-preview-card"
              to={`/work/${project.slug}`}
              key={project.id}
              aria-label={`Lihat proyek ${project.title}`}
              data-reveal="fade-up"
              data-reveal-delay={String(index * 90)}
            >
              <div className="selected-preview-card-top">
                <div className="selected-preview-card-image-wrapper">
                  <img
                    src={project.coverImage}
                    alt={`Preview ${project.title}`}
                    className="selected-preview-card-image"
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
                <div className="selected-preview-card-overlay" aria-hidden="true">
                  <span className="selected-preview-card-notch selected-preview-card-notch-left" />
                  <span className="selected-preview-card-notch selected-preview-card-notch-right" />
                  <span className="selected-preview-card-arrow"><ArrowUpRight size={23} /></span>
                </div>
              </div>
              <div className="selected-preview-card-content">
                <div className="selected-preview-card-meta">
                  <span>{project.categoryLabel || 'Web Application'}</span>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="selected-preview-card-title">{project.title}</h3>
                <p className="selected-preview-card-description">{project.summary || project.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="selected-projects-attribution">
          Project preview-card interaction inspired by <a href="https://david-hckh.com" target="_blank" rel="noreferrer">David Heckhoff</a>.
        </p>
      </div>
    </section>
  );
}

export default SelectedWork;
