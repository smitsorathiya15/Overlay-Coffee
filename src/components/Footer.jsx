import React, { useState } from 'react';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        
        {/* Newsletter / Roastery Drops Banner */}
        <div className="footer-newsletter-banner">
          <div className="footer-newsletter-text">
            <span className="footer-badge">✦ The Melbourne Coffee Journal</span>
            <h3>Receive Single-Origin Micro-Lot Harvest Releases</h3>
            <p>
              Subscribe for weekly cupping session invitations, seasonal roast drops, and architectural notes from our Little Lonsdale Street sanctuary.
            </p>
          </div>
          <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
            {subscribed ? (
              <div className="footer-subscribed-msg">
                ✓ Welcome to the Overlay Coffee Journal. Check your inbox soon.
              </div>
            ) : (
              <>
                <input 
                  type="email" 
                  className="footer-newsletter-input" 
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn-primary" style={{ padding: '0.75rem 1.5rem', whiteSpace: 'nowrap' }}>
                  Subscribe
                </button>
              </>
            )}
          </form>
        </div>

        {/* 4-Column Footer Navigation Grid */}
        <div className="footer-grid">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="footer-col footer-brand">
            <a href="#hero" className="logo" onClick={scrollToTop}>
              OVERLAY<span className="logo-badge">MELBOURNE CBD</span>
            </a>
            <p>
              A serene sanctuary of precision single-origin espresso extraction, slow-poured filter rituals, French Canelés de Bordeaux, and spatial stillness in the heart of Melbourne.
            </p>
            <div className="footer-badge">
              ✦ SCA Single Origins 88+ • Melbourne Specialty Guild
            </div>
            <div className="footer-social-row">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" title="Instagram @overlaycoffee" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="mailto:hello@overlaycoffee.melbourne" className="footer-social-btn" title="Email hello@overlaycoffee.melbourne" aria-label="Email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </a>
              <a href="https://maps.google.com/?q=Overlay+Coffee+Melbourne+320+Little+Lonsdale+St" target="_blank" rel="noopener noreferrer" className="footer-social-btn" title="Google Maps Directions" aria-label="Directions">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="footer-col">
            <h4>Explore Sanctuary</h4>
            <ul className="footer-links">
              <li><a href="#tour"><span>→</span> 3D Virtual Tour & Flight</a></li>
              <li><a href="#story"><span>→</span> The Melbourne Ritual</a></li>
              <li><a href="#menu"><span>→</span> Seasonal Specialty Menu</a></li>
              <li><a href="#gallery"><span>→</span> Spatial Visual Gallery</a></li>
              <li><a href="#location"><span>→</span> Little Lonsdale St & Hours</a></li>
            </ul>
          </div>

          {/* Col 3: Hours & Service Rituals */}
          <div className="footer-col">
            <h4>Hours & Rituals</h4>
            <ul className="footer-info-list">
              <li>
                <span className="footer-info-highlight">Monday – Friday:</span> 7:00 AM – 4:00 PM
              </li>
              <li>
                <span className="footer-info-highlight">Saturday – Sunday:</span> 8:00 AM – 4:00 PM
              </li>
              <li>
                <span>✦</span> Fresh Canelés de Bordeaux baked daily at 7:00 AM
              </li>
              <li>
                <span>✦</span> Single-Origin Whole Beans & Pour-Over Rituals
              </li>
              <li>
                <span className="footer-info-highlight">Service:</span> Dine-In • Takeaway • Retail
              </li>
            </ul>
          </div>

          {/* Col 4: Location & Direct Contact */}
          <div className="footer-col">
            <h4>Visit Melbourne CBD</h4>
            <ul className="footer-info-list">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" style={{ flexShrink: 0, marginTop: '3px' }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>Shop 1, 320 Little Lonsdale St, Melbourne VIC 3000</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" style={{ flexShrink: 0, marginTop: '3px' }}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <a href="mailto:hello@overlaycoffee.melbourne" style={{ color: '#d6cec7' }}>hello@overlaycoffee.melbourne</a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" style={{ flexShrink: 0, marginTop: '3px' }}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>Walking distance from Melbourne Central Station</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Copyright, Legal & Back to Top */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Overlay Coffee Melbourne. All rights reserved. Crafted with architectural stillness.</p>
          <div className="footer-bottom-meta">
            <span>Shop 1, 320 Little Lonsdale St • Melbourne VIC 3000</span>
            <button className="btn-back-to-top" onClick={scrollToTop} aria-label="Back to Top">
              Back to Top ↑
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
