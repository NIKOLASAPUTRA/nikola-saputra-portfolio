import React, { useState } from 'react';
import { Download, ArrowUpRight, CheckCircle2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import './BiographyBento.css';

// Synthesized mechanical keyboard switch "clack / thock" sound
function playKeyClickSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Switch actuation click
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.035);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.045);

    // Bottom-out thock
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(140, now + 0.01);
    osc2.frequency.exponentialRampToValueAtTime(45, now + 0.055);

    gain2.gain.setValueAtTime(0.22, now + 0.01);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc2.start(now + 0.01);
    osc2.stop(now + 0.065);
  } catch {
    // Audio safe fallback
  }
}

const userTools = [
  { name: 'JavaScript', role: 'Programming', iconSrc: '/images/skills/js.svg' },
  { name: 'TypeScript', role: 'Programming', iconSrc: '/images/skills/ts.svg' },
  { name: 'PHP', role: 'Backend Development', iconSrc: '/images/skills/php.svg' },
  { name: 'MySQL', role: 'Database', iconSrc: '/images/skills/sql.svg' },
  { name: 'Supabase', role: 'Database & Backend', iconSrc: '/images/skills/supabase.svg' },
  { name: 'GitHub', role: 'Version Control', iconSrc: '/images/skills/github.svg' },
  { name: 'Vercel', role: 'Deployment', iconSrc: '/images/skills/vercel.svg' },
];

export function BiographyBento() {
  const [downloaded, setDownloaded] = useState(false);
  const [portfolioDownloaded, setPortfolioDownloaded] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [activeKey, setActiveKey] = useState(null);
  const photoRef = React.useRef(null);
  const baseRef = React.useRef(null);
  const spiderRef = React.useRef(null);

  // Staggered Text Reveal (on scroll & idle 3s loop) State & Refs
  const [animKey, setAnimKey] = useState(0);
  const nameBlockRef = React.useRef(null);
  const isInViewRef = React.useRef(false);
  const idleTimerRef = React.useRef(null);
  const lastScrollTriggerRef = React.useRef(0);

  const triggerReveal = React.useCallback(() => {
    setAnimKey((prev) => prev + 1);
  }, []);

  const scheduleNextIdle = React.useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      if (isInViewRef.current) {
        triggerReveal();
        scheduleNextIdle();
      }
    }, 3000);
  }, [triggerReveal]);

  // 1. Intersection Observer: detect visibility in viewport
  React.useEffect(() => {
    const el = nameBlockRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          triggerReveal();
          scheduleNextIdle();
        } else {
          if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerReveal, scheduleNextIdle]);

  // 2. Scroll Listener: triggers immediately when scrolling, resets 3s idle counter
  React.useEffect(() => {
    const handleScroll = () => {
      if (!isInViewRef.current) return;

      const now = Date.now();
      // Trigger immediately when scrolling (throttled to 750ms during continuous scroll)
      if (now - lastScrollTriggerRef.current > 750) {
        lastScrollTriggerRef.current = now;
        triggerReveal();
      }

      // Reset the 3-second idle timer so it starts counting after scrolling ceases
      scheduleNextIdle();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [triggerReveal, scheduleNextIdle]);

  const handleKeyClick = (name) => {
    playKeyClickSound();
    setActiveKey(name);
    setTimeout(() => {
      setActiveKey((curr) => (curr === name ? null : curr));
    }, 160);
  };

  const updateRevealSpot = () => {};

  const handleMouseMove = (e) => {
    updateRevealSpot(e.clientX, e.clientY);
  };

  const handleMouseEnter = (e) => {
    setIsRevealing(true);
    updateRevealSpot(e.clientX, e.clientY);
  };

  const handleMouseLeave = () => {
    setIsRevealing(false);
    if (baseRef.current) {
      baseRef.current.style.maskImage = '';
      baseRef.current.style.webkitMaskImage = '';
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      updateRevealSpot(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchStart = (e) => {
    setIsRevealing(true);
    if (e.touches && e.touches[0]) {
      updateRevealSpot(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = () => {
    setIsRevealing(false);
  };

  const handleDownloadCV = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  const handleDownloadPorto = () => {
    setPortfolioDownloaded(true);
    setTimeout(() => setPortfolioDownloaded(false), 3000);
  };

  return (
    <div className="editorial-resume-stage" data-reveal="fade-up">
      {/* TOP ROW: [PHOTO] [NAME + BIO + BUTTONS] [EXPERIENCE] [EDUCATION] */}
      <div className="resume-top-grid">
        {/* COLUMN 1: PHOTO (PURE CUTOUT WITH SPIDER-MAN HOVER SPOTLIGHT) */}
        <div className="resume-col-photo">
          <div
            ref={photoRef}
            className={`sal-photo-stage ${isRevealing ? 'is-revealing' : ''}`}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            title="Hover cursor to reveal Spider-Man costume"
          >
            {/* Normal / Base Photo */}
            <img
              ref={baseRef}
              src="/images/nikola-portrait.png"
              alt="Nikola Saputra"
              className="sal-photo-layer sal-photo-base"
              fetchpriority="high"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.visibility = 'hidden';
              }}
              draggable="false"
            />

            {/* Spider-Man reveal layer */}
            <img
              ref={spiderRef}
              src="/images/nikola-spiderman.png"
              alt="Nikola Saputra Spider-Man"
              className="sal-photo-layer sal-photo-spiderman"
              decoding="async"
              onError={(e) => {
                e.currentTarget.src = '/images/nikola-portrait.png';
              }}
              draggable="false"
            />
          </div>
        </div>

        {/* COLUMN 2: NAME + BIO NARRATIVE + HORIZONTAL ACTION BUTTONS */}
        <div className="resume-col-bio">
          <div ref={nameBlockRef} className="resume-name-block" aria-label="Nikola Saputra">
            <div key={animKey} className="stagger-split-container">
              <span className="resume-name-saldan split-word">
                {'Nikola'.split('').map((char, index) => (
                  <span key={`s-${index}`} className="split-char-mask">
                    <span
                      className="split-char"
                      style={{ animationDelay: `${index * 42}ms` }}
                    >
                      {char}
                    </span>
                  </span>
                ))}
              </span>
              <span className="split-space">&nbsp;</span>
              <span className="resume-name-rama split-word">
                {'Saputra'.split('').map((char, index) => (
                  <span key={`r-${index}`} className="split-char-mask">
                    <span
                      className="split-char"
                      style={{ animationDelay: `${(6 + 1 + index) * 42}ms` }}
                    >
                      {char}
                    </span>
                  </span>
                ))}
              </span>
            </div>
          </div>

          <p className="resume-bio-paragraph">
            Senior IT professional and graduate of Informatics and Computer Engineering Education from Universitas Negeri Makassar (GPA 3.89/4.00, Cum Laude), focused on web application development, database integration, and practical digital systems.
          </p>

          <div className="resume-actions-horizontal">
            <Button
              variant="primary"
              size="sm"
              href="/resume/Nikola-Saputra-CV.pdf"
              download="CV_Nikola_Saputra.pdf"
              onClick={handleDownloadCV}
              title="Download Curriculum Vitae"
            >
              {downloaded ? <CheckCircle2 size={15} /> : <Download size={15} />}
              <span>{downloaded ? 'CV Downloaded' : 'Download CV'}</span>
            </Button>
            <Button
              variant="secondary"
              size="sm"
              href="/certificates/"
              
              onClick={handleDownloadPorto}
              title="View certificates"
            >
              {portfolioDownloaded ? <CheckCircle2 size={15} /> : <FileText size={15} />}
              <span>{portfolioDownloaded ? 'Certificates Opened' : 'View Certificates'}</span>
            </Button>
            <Button to="/contact" variant="outline" size="sm">
              <span>Contact me</span>
              <ArrowUpRight size={14} />
            </Button>
          </div>
        </div>

        {/* COLUMN 3: EXPERIENCE */}
        <div className="resume-col-experience">
          <div className="resume-section-eyebrow">
            <span>E X P E R I E N C E</span>
          </div>

          <div className="resume-track-items">
            <div className="track-card-row">
              <div className="track-logo-shield" title="BPS Kabupaten Maros">
                <img src="/images/brand-bps.svg" alt="BPS Kabupaten Maros" className="track-logo-img" />
              </div>
              <div className="track-details">
                <div className="track-title">BPS Kabupaten Maros</div>
                <div className="track-desc">IT / Data Management & Web Developer Intern • Okt 2026–Mar 2027</div>
              </div>
            </div>

            <div className="track-card-row">
              <div className="track-logo-shield" title="Dinas Pemuda dan Olahraga">
                <img
                  src="/images/brand-dispora.svg"
                  alt="Dinas Pemuda dan Olahraga"
                  className="track-logo-img"
                  onError={(e) => { e.currentTarget.src = '/images/brand-dispora.svg'; }}
                />
              </div>
              <div className="track-details">
                <div className="track-title">Dinas Pemuda dan Olahraga</div>
                <div className="track-desc">Graphic Design / Multimedia Intern • 2025</div>
              </div>
            </div>
          </div>
        </div>

        {/* COLUMN 4: EDUCATION */}
        <div className="resume-col-education">
          <div className="resume-section-eyebrow">
            <span>E D U C A T I O N</span>
          </div>

          <div className="resume-track-items">
            <div className="track-card-row">
              <div className="track-logo-shield" title="Universitas Negeri Makassar">
                <img src="/images/brand-smk.svg" alt="Universitas Negeri Makassar" className="track-logo-img" />
              </div>
              <div className="track-details">
                <div className="track-title">Universitas Negeri Makassar</div>
                <div className="track-desc">Pendidikan Teknik Informatika dan Komputer • IPK 3,89 • 2022–2026</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TOOLS & SOFTWARE ROW (3D KEYCAPS ONLY, BORDERLESS & CLICKABLE) */}
      <div className="resume-tools-row">
        <div className="resume-section-eyebrow" style={{ marginBottom: '1.5rem' }}>
          <span>T O O L S  &  S O F T W A R E</span>
        </div>

        <div className="resume-keycaps-row">
          {userTools.map((tool) => {
            const isPressed = activeKey === tool.name;
            return (
              <button
                type="button"
                key={tool.name}
                className={`resume-keycap-btn ${isPressed ? 'is-pressed' : ''}`}
                onClick={() => handleKeyClick(tool.name)}
                title={`${tool.name} keycap • Click to press`}
                aria-label={`${tool.name} keycap`}
              >
                <img
                  src={tool.iconSrc}
                  alt={`${tool.name} Keycap`}
                  className="resume-keycap-img"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.style.visibility = 'hidden';
                  }}
                  draggable="false"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM ROW: CONTACT */}
      <div className="resume-bottom-row">
        <div className="resume-section-eyebrow" style={{ marginBottom: '1.25rem' }}>
          <span>C O N T A C T</span>
        </div>

        <div className="contact-items-grid">
          <div>
            <div className="contact-item-label">Email</div>
            <a href="mailto:nikolasaputra1745@gmail.com" className="contact-item-val">nikolasaputra1745@gmail.com</a>
          </div>
          <div>
            <div className="contact-item-label">Location</div>
            <span className="contact-item-val">Makassar, Indonesia</span>
          </div>
          <div>
            <div className="contact-item-label">LinkedIn</div>
            <a href="https://www.linkedin.com/in/nikolasaputra1" target="_blank" rel="noopener noreferrer" className="contact-item-val">nikolasaputra1</a>
          </div>
          <div>
            <div className="contact-item-label">GitHub</div>
            <a href="https://github.com/NIKOLASAPUTRA" target="_blank" rel="noopener noreferrer" className="contact-item-val">github.com/NIKOLASAPUTRA</a>
          </div>
          <div>
            <div className="contact-item-label">Instagram</div>
            <a href="https://www.instagram.com/nicholas_snf/" target="_blank" rel="noopener noreferrer" className="contact-item-val">@nicholas_snf</a>
          </div>
          <div>
            <div className="contact-item-label">Website</div>
            <a href="https://nikolasaputra.github.io" target="_blank" rel="noopener noreferrer" className="contact-item-val">nikolasaputra.github.io</a>
          </div>
        </div>
      </div>
    </div>
  );
}
