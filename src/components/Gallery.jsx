import React from 'react';

const GALLERY_ITEMS = [
  { img: "assets/images/overlay-front.png", title: "Storefront & Laneway", subtitle: "Shop 1, 320 Little Lonsdale Street", className: "col-2 row-2" },
  { img: "assets/images/overlay-counter.png", title: "Pastry Counter & Barista", subtitle: "Fresh Canelés & Espresso Station" },
  { img: "assets/images/latte-pour.jpg", title: "Tulip Latte Art", subtitle: "Textured Microfoam Craft" },
  { img: "assets/images/overlay-interior.png", title: "Interior Lightbox Canopy", subtitle: "Suspended Ceiling & Service Bar", className: "col-2" },
  { img: "assets/images/pourover-prep.jpg", title: "V60 Slow Brew Ritual", subtitle: "Single Origin Extraction" },
  { img: "assets/images/coffee-beans.jpg", title: "Roasted Micro-lots", subtitle: "Direct Trade Ethiopian Heirloom" },
  { img: "assets/images/courtyard.jpg", title: "Laneway Atmosphere", subtitle: "Melbourne Sunlit Morning", className: "col-2" },
  { img: "assets/images/overlay-sign.png", title: "Architectural Identity", subtitle: "Minimalist Signage & Glass Reflection", className: "col-2" }
];

export const Gallery = ({ onOpenLightbox }) => {
  return (
    <section className="section-padding" id="gallery">
      <div className="container">
        <div className="section-header">
          <div className="section-subtitle">Visual Experience</div>
          <h2 className="section-title">The Overlay Aesthetic</h2>
          <p className="section-desc">
            A glimpse inside our Melbourne space, from the morning barista calibration to fresh canelé batches and sunlight through the glass.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <div 
              key={idx} 
              className={`gallery-item ${item.className || ''}`}
              onClick={() => onOpenLightbox(item.img, item.title)}
            >
              <img src={item.img} alt={item.title} />
              <div className="gallery-hover-overlay">
                <h5>{item.title}</h5>
                <p>{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
