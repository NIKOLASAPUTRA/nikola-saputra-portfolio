import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Download, FileText } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Button } from '@/components/ui/Button';
import './Header.css';
import { useLanguage } from '@/i18n/LanguageProvider';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle escape key to close menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: t('navHome'), to: '/' },
    { label: t('navAbout'), to: '/about' },
    { label: t('navExperience'), to: '/experience' },
    { label: t('navProject'), to: '/work' },
    { label: t('navContact'), to: '/contact' },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Wordmark: Minimalist & Elegant */}
        <Link to="/" className="header-wordmark" aria-label="Nikola Saputra Home">
          <span>Nikola Saputra</span>
        </Link>

        {/* Desktop Navigation: Minimalist without pill background/border */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="header-actions">
          <label className="language-switcher" aria-label="Select language">
            <span aria-hidden="true">文</span>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Website language">
              <option value="id">ID</option><option value="en">EN</option><option value="ja">日本語</option>
            </select>
          </label>
          {/* Download Documents (CV & Porto) */}
          <div className="header-download-group">
            <a
              href="/resume/Nikola-Saputra-CV.pdf"
              download="CV_Nikola_Saputra.pdf"
              className="header-download-btn"
              title="Download Curriculum Vitae (PDF)"
              aria-label="Download CV Nikola Saputra"
            >
              <Download size={13} className="header-download-icon" />
              <span>{t('downloadCV')}</span>
            </a>
            <a
              href="/certificates"
              
              className="header-download-btn header-download-porto"
              title="View certificates"
              aria-label="View certificates for Nikola Saputra"
            >
              <FileText size={13} className="header-download-icon" />
              <span>{t('certificates')}</span>
            </a>
          </div>

          <ThemeToggle />

          <Button to="/contact" size="sm" variant="primary" className="header-cta-btn">
            <span>{t('getInTouch')}</span>
            <ArrowUpRight size={14} />
          </Button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div
          className="mobile-nav-overlay"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden={!mobileMenuOpen}
        >
          <div
            id="mobile-navigation"
            className="mobile-nav-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              >
                <span>{item.label}</span>
              </NavLink>
            ))}

            <div className="mobile-nav-downloads">
              <span className="mobile-nav-section-title">{t("documents")}</span>
              <div className="mobile-nav-downloads-grid">
                <a
                  href="/resume/Nikola-Saputra-CV.pdf"
                  download="CV_Nikola_Saputra.pdf"
                  className="mobile-download-btn"
                >
                  <Download size={15} />
                  <span>{t('downloadCV')}</span>
                </a>
                <a
                  href="/certificates"
                  
                  className="mobile-download-btn"
                >
                  <FileText size={15} />
                  <span>{t('certificates')}</span>
                </a>
              </div>
            </div>

            <div className="mobile-nav-footer">
              <Button to="/contact" variant="primary" size="md" style={{ width: '100%' }}>
                <span>{t('startProject')}</span>
                <ArrowUpRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
