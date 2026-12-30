import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, User, Layers } from 'lucide-react';
import './HeroVisual3D.css';

export function HeroVisual3D() {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const animFrameRef = useRef(null);
  const lastTimeRef = useRef(performance.now());
  
  // Rotating font families for "Folio" changing every 1.5s
  const folioFonts = [
    { id: 'instrument', family: "'Instrument Serif', Georgia, serif" },
    { id: 'playfair', family: "'Playfair Display', serif" },
    { id: 'bodoni', family: "'Bodoni Moda', serif" },
    { id: 'cormorant', family: "'Cormorant Garamond', Georgia, serif" },
    { id: 'newsreader', family: "'Newsreader', serif" },
  ];
  const [folioFontIndex, setFolioFontIndex] = useState(0);
  const [fontFading, setFontFading] = useState(false);

  // Interval switching font every 0.8 seconds (800ms)
  useEffect(() => {
    const timer = setInterval(() => {
      setFontFading(true);
      setTimeout(() => {
        setFolioFontIndex((prev) => (prev + 1) % folioFonts.length);
        setFontFading(false);
      }, 120);
    }, 800);

    return () => clearInterval(timer);
  }, [folioFonts.length]);

  // Calmer, luxurious rotation speed
  const defaultSpeed = 0.0075;
  const hoverSpeed = 0.0016;
  const speedRef = useRef(defaultSpeed);

  // Six orbiting technologies from Nikola's supplied CV and project stack.
  const tools = [
    { id: 'javascript', name: 'JavaScript', role: 'Programming', iconSrc: '/images/skills/js.svg', baseAngle: 0 },
    { id: 'typescript', name: 'TypeScript', role: 'Typed JavaScript', iconSrc: '/images/skills/ts.svg', baseAngle: (2 * Math.PI) / 6 },
    { id: 'php', name: 'PHP', role: 'Backend Development', iconSrc: '/images/skills/php.svg', baseAngle: (4 * Math.PI) / 6 },
    { id: 'mysql', name: 'MySQL', role: 'Database', iconSrc: '/images/skills/sql.svg', baseAngle: (6 * Math.PI) / 6 },
    { id: 'supabase', name: 'Supabase', role: 'Database & Backend', iconSrc: '/images/skills/supabase.svg', baseAngle: (8 * Math.PI) / 6 },
    { id: 'vercel', name: 'Vercel', role: 'Deployment', iconSrc: '/images/skills/vercel.svg', baseAngle: (10 * Math.PI) / 6 },
  ];

  // Animation loop with gentle deceleration on hover
  useEffect(() => {
    const animate = (currentTime) => {
      const delta = currentTime - lastTimeRef.current;
      lastTimeRef.current = currentTime;

      const targetSpeed = isHovered ? hoverSpeed : defaultSpeed;
      speedRef.current += (targetSpeed - speedRef.current) * 0.05;

      setRotationAngle((prev) => (prev + (speedRef.current * delta) / 16.66) % (2 * Math.PI));

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isHovered]);

  // Tighter orbit radius so tools stay close together around the head
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;
  const radiusX = isDesktop ? 240 : 160;
  const radiusY = isDesktop ? 52 : 36;
  const maxScale = 1.05;
  const minScale = 0.84;

  const currentFolioFont = folioFonts[folioFontIndex];

  const portraitStageRef = useRef(null);
  const spiderPortraitRef = useRef(null);
  const [isSpiderHover, setIsSpiderHover] = useState(false);

  // Restrict the reveal interaction to the clothing silhouette. The pointer
  // only reveals a small circular patch of the alternate suit image.
  const shirtAreaPolygon = [
    [50, 33], [58, 36], [70, 38], [84, 42], [94, 48], [98, 58],
    [96, 87], [90, 94], [10, 94], [4, 87], [2, 58], [6, 48],
    [16, 42], [30, 38], [42, 36],
  ];

  const isInsideShirtArea = (x, y) => {
    let inside = false;
    for (let i = 0, j = shirtAreaPolygon.length - 1; i < shirtAreaPolygon.length; j = i++) {
      const [xi, yi] = shirtAreaPolygon[i];
      const [xj, yj] = shirtAreaPolygon[j];
      const intersects = ((yi > y) !== (yj > y)) &&
        (x < ((xj - xi) * (y - yi)) / ((yj - yi) || 0.00001) + xi);
      if (intersects) inside = !inside;
    }
    return inside;
  };

  const updateSpiderSpot = (clientX, clientY) => {
    const image = spiderPortraitRef.current;
    if (!image) return;

    const rect = image.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    if (x < 0 || x > 100 || y < 0 || y > 100 || !isInsideShirtArea(x, y)) {
      setIsSpiderHover(false);
      return;
    }

    const revealRadius = Math.min(64, Math.max(34, rect.width * 0.115));
    image.style.setProperty('--reveal-x', `${x}%`);
    image.style.setProperty('--reveal-y', `${y}%`);
    image.style.setProperty('--reveal-radius', `${revealRadius}px`);
    setIsSpiderHover(true);
  };

  const handlePortraitMouseMove = (e) => updateSpiderSpot(e.clientX, e.clientY);
  const handlePortraitMouseEnter = (e) => updateSpiderSpot(e.clientX, e.clientY);
  const handlePortraitMouseLeave = () => setIsSpiderHover(false);

  const handlePortraitTouchMove = (e) => {
    if (e.touches && e.touches[0]) updateSpiderSpot(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handlePortraitTouchStart = (e) => {
    if (e.touches && e.touches[0]) updateSpiderSpot(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handlePortraitTouchEnd = () => setIsSpiderHover(false);

  return (
    <div
      className="hero-composition-wrap"
      aria-label="Interactive 3D tool showcase revolving around Nikola Saputra"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Radial Glow */}
      <div className="hero-portrait-glow" aria-hidden="true" />

      {/* Dynamic Background Watermark Typography: Porto (Regular) + Folio (Dynamic Italic) */}
      <div className="hero-bg-watermark" aria-hidden="true">
        <span className="watermark-porto">Porto</span>
        <span
          className={`watermark-folio ${fontFading ? 'fading' : ''}`}
          style={{ fontFamily: currentFolioFont.family }}
        >
          Folio
        </span>
      </div>

      {/* SVG Connecting Lines (inspired by Mindly reference) */}
      <svg className="hero-connecting-lines" viewBox="0 0 1280 720" fill="none" aria-hidden="true">
        <path d="M 220 250 C 400 270, 470 380, 520 390" />
        <path d="M 1060 300 C 880 280, 810 380, 760 390" />
      </svg>

      {/* Left Floating Panel */}
      <div className="floating-side-card floating-card-left">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
          <Layers size={14} color="var(--accent-strong)" />
          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 600 }}>
            Toolchain
          </span>
        </div>
        <div className="floating-card-title">Building practical digital solutions.</div>
        <div className="floating-card-caption">Web development, databases, and IT systems.</div>
      </div>

      {/* Right Floating Panel */}
      <div className="floating-side-card floating-card-right">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
          <Sparkles size={14} color="var(--accent-strong)" />
          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 600 }}>
            Discipline
          </span>
        </div>
        <div className="floating-card-title">IT & Software Development.</div>
        <div className="floating-card-caption">Applications, data workflows, and digital services.</div>
      </div>

      {/* Central Portrait Stage (with interactive Spider-Man costume hover spotlight) */}
      <div className="hero-stage-center">
        {!imageError ? (
          <div
            ref={portraitStageRef}
            className={`hero-portrait-stage ${isSpiderHover ? 'is-revealing' : ''}`}
            onMouseEnter={handlePortraitMouseEnter}
            onMouseMove={handlePortraitMouseMove}
            onMouseLeave={handlePortraitMouseLeave}
            onTouchStart={handlePortraitTouchStart}
            onTouchMove={handlePortraitTouchMove}
            onTouchEnd={handlePortraitTouchEnd}
            title="Move the pointer over the suit to reveal a small Spider-Man costume detail"
          >
            {/* Base Graduation Suit Portrait */}
            <img
              src="/images/nikola-portrait.png"
              alt="Nikola Saputra"
              className="hero-portrait-img hero-portrait-base"
              fetchpriority="high"
              decoding="async"
              onError={() => setImageError(true)}
              draggable="false"
            />

            {/* Spider-Man Reveal Costume */}
            <img
              ref={spiderPortraitRef}
              src="/images/nikola-spiderman.png"
              alt="Nikola Saputra Spider-Man"
              className="hero-portrait-img hero-portrait-spider"
              decoding="async"
              onError={(e) => {
                e.currentTarget.src = '/images/nikola-portrait.png';
              }}
              draggable="false"
            />
          </div>
        ) : (
          <div className="hero-portrait-placeholder">
            <User size={64} strokeWidth={1.5} style={{ marginBottom: '0.75rem', color: 'var(--muted)' }} />
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--text)', marginBottom: '0.25rem' }}>
              Nikola Saputra
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--muted)', maxWidth: '240px' }}>
              Foto profil Nikola Saputra
            </div>
          </div>
        )}

        {/* Orbiting Tools: Passes in front (z-index: 10) and behind (z-index: 2) */}
        <div className="orbit-tools-container" aria-hidden="true">
          {tools.map((tool) => {
            const currentAngle = (rotationAngle + tool.baseAngle) % (2 * Math.PI);
            
            const x = Math.sin(currentAngle) * radiusX;
            const y = Math.cos(currentAngle) * radiusY;
            const depth = Math.cos(currentAngle);
            const isFront = depth > 0;

            const normalizedDepth = (depth + 1) / 2;
            const scale = minScale + normalizedDepth * (maxScale - minScale);
            const opacity = 0.52 + normalizedDepth * 0.48;
            const tiltDeg = Math.sin(currentAngle) * 4;

            return (
              <div
                key={tool.id}
                className={`orbit-tool-card ${isFront ? 'is-front' : 'is-back'}`}
                style={{
                  transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${tiltDeg}deg)`,
                  zIndex: isFront ? 10 : 2,
                  opacity: opacity,
                  filter: isFront ? 'none' : 'blur(0.8px)',
                }}
                title={`${tool.name} — ${tool.role}`}
              >
                <div className="orbit-tool-icon-wrap">
                  <img
                    src={tool.iconSrc}
                    alt={tool.name}
                    className="orbit-tool-icon-img"
                    loading="eager"
                  />
                </div>
                <div className="orbit-tool-info">
                  <span className="orbit-tool-name">{tool.name}</span>
                  <span className="orbit-tool-role">{tool.role}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Corner Markers matching reference */}
      <div className="hero-bottom-left-badge">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)', display: 'inline-block' }} />
          <span>Open to select creative roles & projects</span>
        </div>
      </div>

      <div className="hero-bottom-right-badge">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span className="font-serif-italic">Less chaos.</span>
          <span>More clarity.</span>
        </div>
      </div>
    </div>
  );
}
