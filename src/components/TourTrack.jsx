import React from 'react';
import { TOUR_STOPS } from '../data/tourData.js';

export const TourTrack = ({ activeStopIdx = 0, onSelectStop, currentTheme = 'morning', onSetTheme, onOpenReserve }) => {
  const currentStop = TOUR_STOPS[activeStopIdx] || TOUR_STOPS[0];

  return (
    <section className="tour-track-container" id="tour">
      <div className="tour-sticky-hud">
        
        {/* Top HUD Bar */}
        <div className="hud-top-bar">
          <div className="tour-progress-box">
            <div className="tour-stop-num">0{currentStop.id}</div>
            <div className="tour-stop-title-wrap">
              <h3>{currentStop.title}</h3>
              <p>{currentStop.subtitle}</p>
            </div>
          </div>

          <div className="lighting-controller">
            <button 
              className={`light-btn ${currentTheme === 'morning' ? 'active' : ''}`}
              onClick={() => onSetTheme('morning')}
              title="Morning Crisp Light"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
              Morning
            </button>
            <button 
              className={`light-btn ${currentTheme === 'golden' ? 'active' : ''}`}
              onClick={() => onSetTheme('golden')}
              title="Golden Hour Warm Light"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>
              Golden
            </button>
            <button 
              className={`light-btn ${currentTheme === 'night' ? 'active' : ''}`}
              onClick={() => onSetTheme('night')}
              title="Moody Evening Ambience"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              Night
            </button>
          </div>
        </div>

        {/* Center HUD */}
        <div className="tour-center-hud">
          <div className="stop-detail-card">
            <div className="stop-card-header">
              <span className="stop-badge">Interactive 3D Stop</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', fontFamily: 'var(--font-mono)' }}>Scroll to advance</span>
            </div>

            <h2>{currentStop.title}</h2>
            <p>{currentStop.desc}</p>

            <div className="stop-features-list">
              {currentStop.features.map((feat, idx) => (
                <span key={idx} className="stop-feat-tag">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                  {feat}
                </span>
              ))}
            </div>

            <div className="stop-card-actions">
              <button className="btn-primary" onClick={onOpenReserve}>
                Pre-Order / Reserve
              </button>
              <a href="#menu" className="btn-secondary">
                Explore Menu
              </a>
            </div>
          </div>

          <div className="stop-thumb-preview">
            <img src={currentStop.img} alt={currentStop.title} />
            <div className="stop-thumb-overlay">
              <span>0{currentStop.id} • Live View</span>
            </div>
          </div>
        </div>

        {/* Bottom HUD: 8-Stop Timeline Navigation */}
        <div className="hud-bottom-bar">
          <div className="tour-timeline-nav">
            {TOUR_STOPS.map((stop, idx) => (
              <div 
                key={stop.id} 
                className={`timeline-step ${idx === activeStopIdx ? 'active' : ''}`}
                onClick={() => onSelectStop(idx)}
                title={`${stop.id}. ${stop.title}`}
              >
                <div className="step-dot" />
                <span className="step-name">{stop.id}. {stop.title.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
