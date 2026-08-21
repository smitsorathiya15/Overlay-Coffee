import React, { useState } from 'react';
import { MENU_ITEMS } from '../data/menuData.js';

export const Menu = ({ onQuickPreorder }) => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems = activeFilter === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section className="section-padding menu-section" id="menu">
      <div className="container">
        <div className="section-header">
          <div className="section-subtitle">Craft & Flavor</div>
          <h2 className="section-title">Curated Seasonal Offerings</h2>
          <p className="section-desc">
            Explore our daily rotated specialty filter coffees, espresso concoctions, and freshly baked French patisserie.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="menu-filter-bar">
          <button 
            className={`menu-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Offerings
          </button>
          <button 
            className={`menu-filter-btn ${activeFilter === 'filter' ? 'active' : ''}`}
            onClick={() => setActiveFilter('filter')}
          >
            Filter & Single Origin
          </button>
          <button 
            className={`menu-filter-btn ${activeFilter === 'espresso' ? 'active' : ''}`}
            onClick={() => setActiveFilter('espresso')}
          >
            Espresso & Milk
          </button>
          <button 
            className={`menu-filter-btn ${activeFilter === 'signature' ? 'active' : ''}`}
            onClick={() => setActiveFilter('signature')}
          >
            Signatures & Matcha
          </button>
          <button 
            className={`menu-filter-btn ${activeFilter === 'bakery' ? 'active' : ''}`}
            onClick={() => setActiveFilter('bakery')}
          >
            Artisan Pastries
          </button>
        </div>

        {/* Menu Grid */}
        <div className="menu-grid">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className={`menu-item-card ${item.isSignature ? 'signature' : ''}`}
            >
              <div>
                <div className="menu-card-header">
                  <h4>{item.name}</h4>
                  <div className="menu-price">{item.price}</div>
                </div>
                <p className="menu-notes">{item.desc}</p>
              </div>

              <div className="menu-card-footer">
                <div className="menu-tags">
                  {item.tags.map((tag, idx) => (
                    <span key={idx} className="menu-tag">{tag}</span>
                  ))}
                </div>
                <button 
                  className="btn-order-quick"
                  onClick={() => onQuickPreorder(item.name)}
                >
                  + Pre-order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
