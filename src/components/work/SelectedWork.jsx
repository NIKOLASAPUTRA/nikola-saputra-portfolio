import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles, Maximize2, X } from 'lucide-react';
import { mockProjects } from '@/data/mockData';
import { getProjects } from '@/lib/sanityClient';
import './SelectedWork.css';

/**
 * PixelWireframe03 Component
 * Faithful stepped/pixelated wireframe contour of "03"
 * adapting cleanly to light and dark theme palettes.
 */
function PixelWireframe03({ className = '' }) {
  return (
    <svg
      className={`selected-wireframe-03 ${className}`}
      viewBox="0 0 460 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* GLYPH '0' - Stepped Pixelated Outer & Inner Outline */}
      <path
        d="
          M 85 25 
          H 145 V 35 H 160 V 48 H 172 V 64 H 182 V 82 H 190 V 178 H 182 V 196 H 172 V 212 H 160 V 225 H 145 V 235 
          H 85 V 225 H 70 V 212 H 58 V 196 H 48 V 178 H 40 V 82 H 48 V 64 H 58 V 48 H 70 V 35 H 85 Z
          
          M 95 68 
          H 135 V 78 H 145 V 92 H 152 V 168 H 145 V 182 H 135 V 192 
          H 95 V 182 H 85 V 168 H 78 V 92 H 85 V 78 H 95 Z
        "
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />

      {/* GLYPH '3' - Stepped Pixelated Outer & Inner Loops */}
      <path
        d="
          M 230 25 
          H 320 V 38 H 335 V 54 H 345 V 72 H 352 V 104 H 345 V 116 H 335 V 124 H 318 V 126 H 338 V 134 H 350 V 146 H 358 V 186 H 350 V 206 H 338 V 222 H 322 V 235 
          H 230 V 212 H 280 V 202 H 298 V 192 H 308 V 172 H 298 V 158 H 280 V 150 H 260 V 122 H 285 V 112 H 302 V 96 H 295 V 78 H 280 V 66 H 270 V 54 H 230 Z

          M 270 66 
          H 295 V 78 H 305 V 96 H 295 V 108 H 270 Z

          M 272 152 
          H 298 V 164 H 310 V 186 H 298 V 198 H 272 Z
        "
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function SelectedWork() {
  const [projects, setProjects] = useState(() => mockProjects);
  const [isLoading, setIsLoading] = useState(true);
  const [modalImage, setModalImage] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const trackRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    getProjects()
      .then((data) => {
        if (isMounted) {
          if (Array.isArray(data) && data.length > 0) {
            const dummySlugs = new Set([
              'kelurahan-cantik',
              'project-kelurahan-cantik',
              'project-umkm-lakessi',
              'umkm-lakessi',
              'sitangkas',
              'project-sitangkas',
              'perdosfit',
              'project-perdosfit',
              'test-project',
              'dummy',
            ]);
            const clean = data.filter((p) => !dummySlugs.has((p.slug || p.id || '').toLowerCase()));
            setProjects(clean.length > 0 ? clean : mockProjects);
          }
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const topProjects = projects;

  // Full Screen Session Stacking Scroll Listener:
  // Tracks scroll position within the 300vh track and calculates smooth bottom-to-top stacking.
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!trackRef.current) {
            ticking = false;
            return;
          }
          const rect = trackRef.current.getBoundingClientRect();
          const stickyOffset = 76;
          const totalScrollable = rect.height - (window.innerHeight - stickyOffset);

          if (totalScrollable <= 0) {
            ticking = false;
            return;
          }

          // Distance scrolled inside this stacking track
          const scrolled = stickyOffset - rect.top;
          const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [topProjects.length]);

  /**
   * Computes precise stacking translation, perspective scale & dimming.
   * 95% Stacking Coverage: Incoming cards cover exactly 95% of preceding cards,
   * leaving a sleek 5% (~23px) top rim visible for each card in the deck.
   */
  const getCardStyle = (index) => {
    if (topProjects.length <= 1) {
      return { translateY: 0, scale: 1, brightness: 1 };
    }

    const numTransitions = topProjects.length - 1;
    const segSize = 1 / numTransitions;

    // 95% stacking coverage: exactly 5% peek of card height (~23px)
    const PEEK_OFFSET = 23;
    const restingY = index * PEEK_OFFSET;

    // Dynamically center the entire deck as stacked layers accumulate
    const currentMaxShift = scrollProgress * (topProjects.length - 1) * PEEK_OFFSET * 0.5;
    const targetY = restingY - currentMaxShift;

    let translateY = targetY;
    const offscreenY = typeof window !== 'undefined' ? Math.max(window.innerHeight, 750) : 800;

    if (index > 0) {
      const enterStart = (index - 1) * segSize;
      const enterEnd = index * segSize;

      if (scrollProgress < enterStart) {
        translateY = offscreenY;
      } else if (scrollProgress >= enterEnd) {
        translateY = targetY;
      } else {
        const t = (scrollProgress - enterStart) / segSize;
        // Smooth cubic ease-out deceleration
        const ease = 1 - Math.pow(1 - t, 3);
        translateY = targetY + (1 - ease) * (offscreenY - targetY);
      }
    } else {
      translateY = targetY;
    }

    // Perspective scaling & dimming for stacked layers underneath (95% overlap)
    let scale = 1;
    let brightness = 1;
    if (index < topProjects.length - 1) {
      const coverStart = index * segSize;
      if (scrollProgress > coverStart) {
        const t = (scrollProgress - coverStart) / segSize;
        scale = Math.max(0.92, 1 - t * 0.018);
        brightness = Math.max(0.72, 1 - t * 0.08);
      }
    }

    return { translateY, scale, brightness };
  };

  /**
   * Ambient Glow for mockup frame matching Reference Image 1
   */
  const getProjectGlow = (project, index) => {
    if (project?.colorPalette && project.colorPalette.length > 0) {
      const primaryHex = project.colorPalette[0]?.hex || '#EAB308';
      return `radial-gradient(circle at 50% 50%, ${primaryHex}44 0%, ${primaryHex}16 55%, transparent 75%)`;
    }
    const defaultGlows = [
      'radial-gradient(circle at 50% 50%, rgba(234, 179, 8, 0.42) 0%, rgba(234, 179, 8, 0.14) 55%, transparent 75%)',
      'radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.42) 0%, rgba(37, 99, 235, 0.14) 55%, transparent 75%)',
      'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.42) 0%, rgba(168, 85, 247, 0.14) 55%, transparent 75%)',
    ];
    return defaultGlows[index % defaultGlows.length];
  };

  return (
    <section
      id="selected-work"
      className="section-selected-work-theme"
      aria-label="Selected Project Showcase"
    >
      {/* Ambient Atmospheric Lighting & Subtle Grid Texture */}
      <div className="selected-work-ambient-mesh" aria-hidden="true" />
      <div className="selected-work-grid-texture" aria-hidden="true" />

      {/* =========================================================================
          FULL-WIDTH SECTION HEADER BANNER (NO SIDE BORDERS)
          Maximizes width across the page with seamless top/bottom lines.
          Title uses `font-serif` ('Instrument Serif') matching other section headers.
         ========================================================================= */}
      <header className="selected-header-banner" data-reveal="fade-up">
        <div className="container selected-banner-inner">
          {/* Giant Stepped Pixel Wireframe "03" in background */}
          <div className="selected-banner-wireframe-wrap">
            <PixelWireframe03 />
          </div>

          {/* Foreground Title & Metadata */}
          <div className="selected-banner-content">
            <div className="selected-banner-left">
              <span className="selected-banner-chip">
                <span className="chip-pulsing-dot" aria-hidden="true" />
                <span>03 / Selected Projects • 2024 — 2025</span>
              </span>

              {/* Title with font-serif: Selected Project */}
              <h2 className="selected-banner-title font-serif">
                <span className="title-row">Selected</span>
                <span className="title-row">Project</span>
              </h2>
            </div>

            {/* Right Side: Minimalist View All Projects Link & Loading Warning */}
            <div className="selected-banner-right">
              {isLoading && (
                <div className="selected-loading-badge" role="status" aria-live="polite">
                  <span className="selected-loading-pulse" aria-hidden="true" />
                  <span>Memuat data proyek...</span>
                </div>
              )}
              <Link to="/work" className="selected-banner-cta-btn" aria-label="View all projects">
                <span>View All Projects</span>
                <ArrowUpRight size={14} className="cta-btn-icon" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================================
          FULL-SCREEN SESSION SCROLLING TRACK (STACKING SHOWCASE)
          The 300vh track pins a 100vh viewport where each project card rises
          slowly from bottom to top to overlap and replace the previous one.
         ========================================================================= */}
      <div
        ref={trackRef}
        className="selected-stack-track"
        style={{ height: `${topProjects.length * 100}vh` }}
      >
        <div className="selected-stack-sticky-stage">
          <div className="container selected-stack-container">
            {topProjects.map((project, index) => {
              const cover = project.coverImage || project.cover_image;
              const toolsList =
                Array.isArray(project.tools) && project.tools.length > 0
                  ? project.tools
                  : Array.isArray(project.tags)
                  ? project.tags
                  : ['UI/UX', 'Figma', 'Prototyping'];

              const { translateY, scale, brightness } = getCardStyle(index);

              return (
                <article
                  key={project.id || index}
                  className="selected-stack-card"
                  style={{
                    zIndex: 10 + index,
                    transform: `translate3d(0, ${translateY}px, 0)`,
                  }}
                >
                  <div
                    className="benchmark-deck-card"
                    style={{
                      transform: `scale(${scale})`,
                      filter: `brightness(${brightness})`,
                    }}
                  >
                    {/* LEFT COLUMN: PROJECT DETAILS & CTAS (Matching Image 1 Reference) */}
                    <div className="benchmark-info-pane">
                      {/* Top Meta Row: [ 01 / 06 ] [ 2026 ] */}
                      <div className="benchmark-meta-row">
                        <span className="benchmark-index-counter">
                          {String(index + 1).padStart(2, '0')} / {String(topProjects.length).padStart(2, '0')}
                        </span>
                        <span className="benchmark-year-tag">{project.year || '2025'}</span>
                      </div>

                      {/* Main Title */}
                      <h3 className="benchmark-title">{project.title}</h3>

                      {/* Description / Summary */}
                      <p className="benchmark-desc">
                        {project.summary || project.headline}
                      </p>

                      {/* Pill Tags: Next.js, Three.js, etc. */}
                      <div className="benchmark-tags-list">
                        {toolsList.slice(0, 4).map((tool, tIdx) => (
                          <span key={tIdx} className="benchmark-tag-pill">
                            {tool}
                          </span>
                        ))}
                      </div>

                      {/* White Pill Action Button: Visit site ↗ */}
                      <div className="benchmark-action-row">
                        <Link
                          to={`/work/${project.slug}`}
                          className="benchmark-cta-btn"
                          aria-label={`Visit site for ${project.title}`}
                        >
                          <span>Visit Project</span>
                          <ArrowUpRight size={17} className="benchmark-cta-icon" />
                        </Link>
                      </div>
                    </div>

                    {/* RIGHT COLUMN: VISUAL MOCKUP WITH AMBIENT GLOW (Matching Image 1 Reference) */}
                    <div className="benchmark-visual-pane">
                      {/* Warm Ambient Glow behind image */}
                      <div
                        className="benchmark-glow"
                        style={{ background: getProjectGlow(project, index) }}
                        aria-hidden="true"
                      />

                      {/* Inner Rounded Mockup Frame */}
                      <div className="benchmark-mockup-frame">
                        {cover ? (
                          <img
                            src={cover}
                            alt={`Visual preview for ${project.title}`}
                            className="benchmark-mockup-img"
                            loading={index === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                          />
                        ) : (
                          <div className="benchmark-mockup-placeholder">
                            <Sparkles size={36} className="placeholder-sparkle" />
                            <span>{project.title}</span>
                          </div>
                        )}

                        {/* Full View Lightbox Trigger */}
                        {cover && (
                          <button
                            type="button"
                            className="benchmark-zoom-btn"
                            title="View full resolution mockup"
                            aria-label="View full resolution mockup"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setModalImage(cover);
                            }}
                          >
                            <Maximize2 size={15} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container">
        {/* SECTION FOOTER CTA (100% Consistent English) */}
        <div className="selected-footer-cta-box" data-reveal="fade-up">
          <div className="footer-cta-text-wrap">
            <h4 className="footer-cta-heading">Looking for more case studies?</h4>
            <p className="footer-cta-sub">
              Browse the complete archive of web applications, design systems, and digital products.
            </p>
          </div>
          <Link to="/work" className="selected-cta-primary-btn">
            <span>Explore All Projects</span>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      {/* FULL VIEW MODAL LIGHTBOX */}
      {modalImage && (
        <div
          className="selected-lightbox-backdrop"
          onClick={() => setModalImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="selected-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="selected-lightbox-close"
              onClick={() => setModalImage(null)}
              aria-label="Close preview"
            >
              <X size={24} />
            </button>
            <img
              src={modalImage}
              alt="Full resolution project showcase preview"
              className="selected-lightbox-img"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default SelectedWork;