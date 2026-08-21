import React from 'react';

const HOURS = [
  { day: 'Monday', time: '7:00 AM – 4:00 PM', key: 1 },
  { day: 'Tuesday', time: '7:00 AM – 4:00 PM', key: 2 },
  { day: 'Wednesday', time: '7:00 AM – 4:00 PM', key: 3 },
  { day: 'Thursday', time: '7:00 AM – 4:00 PM', key: 4 },
  { day: 'Friday', time: '7:00 AM – 4:00 PM', key: 5 },
  { day: 'Saturday', time: '8:00 AM – 4:00 PM', key: 6 },
  { day: 'Sunday', time: '8:00 AM – 4:00 PM', key: 0 }
];

export const Location = ({ onOpenReserve }) => {
  const currentDay = new Date().getDay();

  return (
    <section className="section-padding" id="location" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="location-grid">
          
          <div className="location-info-card">
            <div className="section-subtitle">Visit Us</div>
            <h3 style={{ fontSize: '2.2rem', marginBottom: '1.5rem' }}>Melbourne CBD</h3>

            <table className="hours-table">
              <tbody>
                {HOURS.map((h) => (
                  <tr key={h.day} className={h.key === currentDay ? 'current-day' : ''}>
                    <td>{h.day}</td>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="transit-list">
              <div className="transit-item">
                <div className="transit-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <span>Shop 1, 320 Little Lonsdale Street, Melbourne VIC 3000</span>
              </div>
              <div className="transit-item">
                <div className="transit-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 17l5-5 5 5M7 7l5 5 5-5"/></svg>
                </div>
                <span>2 min walk from Melbourne Central Station & Swanston St Trams</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a 
                href="https://maps.google.com/?q=Overlay+Coffee+Melbourne+320+Little+Lonsdale+St" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary"
              >
                Open in Google Maps
              </a>
              <button className="btn-secondary" onClick={onOpenReserve}>
                Book Tasting Table
              </button>
            </div>
          </div>

          {/* Location Map View */}
          <div className="map-card-container">
            <iframe 
              className="map-embed-view"
              src="https://maps.google.com/maps?q=320%20Little%20Lonsdale%20St,%20Melbourne%20VIC%203000&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              title="Overlay Coffee Melbourne Location Map"
            />
            <div className="map-overlay-badge">
              <h5>Overlay Coffee</h5>
              <p>Shop 1, 320 Little Lonsdale St</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
