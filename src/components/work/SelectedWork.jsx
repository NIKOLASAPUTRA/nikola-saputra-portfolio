import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { mockProjects } from '@/data/mockData';
import './SelectedWork.css';

// The carousel's card composition and hover treatment are adapted from the
// Selected Projects preview-card concept in David Heckhoff's portfolio.
// Reference: https://david-hckh.com (personal/educational use; attribution retained).
const featuredProjects = [
  {
    ...mockProjects.find((project) => project.id === 'bps-maros-data-center'),
    title: 'BPS Maros Data Center',
    categoryLabel: 'Statistical Data Platform',
    summary: 'Pusat data statistik berbasis web untuk pengelolaan tabel, formulir dinamis, impor Excel, dan alur kerja berbasis peran.',
    prototypeUrl: 'https://bps-maros-data-center.vercel.app/',
  },
  {
    ...mockProjects.find((project) => project.id === 'digital-library'),
    title: 'BPS Perpustakaan Kabupaten Maros',
    categoryLabel: 'Digital Library',
    summary: 'Perpustakaan digital untuk menyajikan katalog koleksi dan memudahkan akses informasi serta dokumen publikasi.',
    prototypeUrl: 'https://bpsperpustakaankabmaros.vercel.app/',
  },
  {
    ...mockProjects.find((project) => project.id === 'attendance-application'),
    title: 'Absensi Karyawan BPS Maros',
    categoryLabel: 'Attendance System',
    summary: 'Aplikasi web untuk mendukung pencatatan kehadiran dan pengelolaan aktivitas absensi karyawan.',
    prototypeUrl: 'https://absensi-karyawan-bps-maros.vercel.app/',
  },
  {
    ...mockProjects.find((project) => project.id === 'nikolaplay'),
    title: 'Nikola Play',
    categoryLabel: 'Personal Web Project',
    summary: 'Proyek personal berupa arcade browser yang menghadirkan kumpulan mini-game dalam satu pengalaman digital.',
    prototypeUrl: 'https://nikolaplay.vercel.app/',
  },
].filter(Boolean);

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const activeProject = featuredProjects[activeIndex];
  const projectCount = featuredProjects.length;

  const goTo = (nextIndex) => {
    setActiveIndex((nextIndex + projectCount) % projectCount);
  };

  const handleTouchStart = (event) => {
    setTouchStartX(event.touches?.[0]?.clientX ?? null);
  };

  const handleTouchEnd = (event) => {
    if (touchStartX === null) return;
    const endX = event.changedTouches?.[0]?.clientX;
    if (typeof endX === 'number') {
      const delta = endX - touchStartX;
      if (Math.abs(delta) > 45) goTo(activeIndex + (delta < 0 ? 1 : -1));
    }
    setTouchStartX(null);
  };

  if (!activeProject) return null;

  return (
    <section id="selected-work" className="section-selected-work-theme" aria-label="Selected Projects">
      <div className="selected-work-ambient-mesh" aria-hidden="true" />
      <div className="selected-work-grid-texture" aria-hidden="true" />

      <div className="selected-projects-shell container">
        <header className="selected-projects-heading" data-reveal="fade-up">
          <div className="selected-projects-heading-copy">
            <span className="selected-projects-eyebrow">
              <span className="selected-projects-live-dot" />
              03 / Selected Projects · 2026
            </span>
            <h2 className="selected-projects-title font-serif">Selected Projects<span>.</span></h2>
            <p className="selected-projects-intro">
              A selection of digital products and web applications I have built.
            </p>
          </div>
          <div className="selected-projects-count" aria-live="polite">
            <span>{String(activeIndex + 1).padStart(2, '0')}</span>
            <i />
            <span>{String(projectCount).padStart(2, '0')}</span>
          </div>
        </header>

        <article
          className="selected-project-slide"
          key={activeProject.id}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          data-reveal="fade-up"
        >
          <div className="selected-project-preview-wrap">
            <div className="selected-project-preview">
              <img
                src={activeProject.coverImage}
                alt={`Preview ${activeProject.title}`}
                className="selected-project-preview-image"
                loading="lazy"
                decoding="async"
              />
              <div className="selected-project-preview-shade" />
              <span className="selected-project-preview-label">LIVE PROJECT</span>
              <a
                className="selected-project-preview-open"
                href={activeProject.prototypeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${activeProject.title} in a new tab`}
              >
                <ArrowUpRight size={22} />
              </a>
            </div>
            <div className="selected-project-preview-caption">
              <span>PROJECT PREVIEW</span>
              <span>{String(activeIndex + 1).padStart(2, '0')} — {String(projectCount).padStart(2, '0')}</span>
            </div>
          </div>

          <div className="selected-project-details">
            <div className="selected-project-meta">
              <span className="selected-project-category">{activeProject.categoryLabel}</span>
              <span className="selected-project-year">{activeProject.year || '2026'}</span>
            </div>
            <h3 className="selected-project-name">{activeProject.title}</h3>
            <p className="selected-project-description">{activeProject.summary}</p>

            <div className="selected-project-tags" aria-label="Technology and project tags">
              {(activeProject.tools || activeProject.tags || []).slice(0, 4).map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="selected-project-actions">
              <a
                href={activeProject.prototypeUrl}
                target="_blank"
                rel="noreferrer"
                className="selected-project-visit"
              >
                <span>Visit Website</span>
                <ExternalLink size={16} />
              </a>
              <div className="selected-project-navigation" aria-label="Project navigation">
                <button type="button" onClick={() => goTo(activeIndex - 1)} aria-label="Previous project">
                  <ArrowLeft size={18} />
                </button>
                <button type="button" onClick={() => goTo(activeIndex + 1)} aria-label="Next project">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </article>

        <nav className="selected-project-pagination" aria-label="Choose project">
          {featuredProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={index === activeIndex ? 'is-active' : ''}
              onClick={() => goTo(index)}
              aria-label={`Show project ${index + 1}: ${project.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <i />
            </button>
          ))}
        </nav>

        <p className="selected-projects-attribution">
          Project-card interaction inspired by <a href="https://david-hckh.com" target="_blank" rel="noreferrer">David Heckhoff</a>.
        </p>
      </div>
    </section>
  );
}

export default SelectedWork;
