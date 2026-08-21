import React from 'react';

export const LightboxModal = ({ isOpen, imageSrc, imageTitle, onClose }) => {
  return (
    <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="lightbox-content">
        <button className="lightbox-close" onClick={onClose} aria-label="Close">✕</button>
        {imageSrc && <img src={imageSrc} alt={imageTitle || "Overlay Coffee Photo"} />}
        {imageTitle && <div className="lightbox-caption">{imageTitle}</div>}
      </div>
    </div>
  );
};
