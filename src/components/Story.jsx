import React from 'react';

export const Story = () => {
  return (
    <section className="section-padding" id="story">
      <div className="container">
        <div className="story-grid">
          <div className="story-text">
            <div className="section-subtitle">The Melbourne Ritual</div>
            <h2 className="section-title">A Sanctuary of Stillness on Little Lonsdale.</h2>
            <p>
              Born in Melbourne’s vibrant CBD coffee landscape, Overlay Coffee was envisioned as an antidote to the rush of daily city life. We merge minimalist Japanese aesthetics with Scandinavian warmth and Australia’s legendary specialty coffee precision.
            </p>
            <p>
              Every surface—from the suspended architectural light canopy to the custom travertine pastry plinths—is calibrated to evoke calm. Here, coffee is not just fuel; it is a contemplative morning ritual.
            </p>

            <div className="story-pillars">
              <div className="pillar-card">
                <div className="pillar-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </div>
                <h4>Micro-Lot Terroir</h4>
                <p>Ethically sourced single origins scored 88+ points, roasted lightly to preserve floral & fruity terroir.</p>
              </div>

              <div className="pillar-card">
                <div className="pillar-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </div>
                <h4>Precision Extraction</h4>
                <p>Custom water mineral profiles and temperature-stable brewing for sublime flavor clarity.</p>
              </div>
            </div>
          </div>

          <div className="story-image-stack">
            <div className="story-img-main">
              <img src="assets/images/overlay-interior.png" alt="Overlay Coffee Architecture & Bar" />
            </div>
            <div className="story-floating-quote">
              <p>"Simplicity is the ultimate sophistication in both coffee brewing and spatial design."</p>
              <span>— Overlay Coffee Melbourne</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
