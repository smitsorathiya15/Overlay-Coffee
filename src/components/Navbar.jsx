import React, { useState, useEffect } from 'react';

export const Navbar = ({ onOpenReserve, isAudioPlaying, onToggleAudio }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <a href="#hero" className="logo">
          Overlay.
          <span className="logo-badge">Melb CBD</span>
        </a>

        <ul className="nav-links" style={{ display: mobileMenuOpen ? 'flex' : undefined }}>
          <li><a href="#tour" className="nav-link" onClick={() => setMobileMenuOpen(false)}>3D Cafe Tour</a></li>
          <li><a href="#story" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Our Story</a></li>
          <li><a href="#menu" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Curated Menu</a></li>
          <li><a href="#gallery" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Gallery</a></li>
          <li><a href="#location" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Location & Hours</a></li>
        </ul>

        <div className="nav-actions">
          {/* Ambient Audio Toggle */}
          <button 
            className={`btn-audio ${isAudioPlaying ? 'playing' : ''}`}
            onClick={onToggleAudio}
            title={isAudioPlaying ? "Mute Ambient Atmosphere" : "Play Ambient Cafe Atmosphere"}
          >
            <div className="audio-bars">
              <span></span><span></span><span></span><span></span>
            </div>
          </button>

          <button className="btn-primary btn-open-reserve" onClick={onOpenReserve}>
            Reserve / Order
          </button>

          <button 
            className="mobile-menu-btn" 
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
};
