import React, { useState, useCallback } from 'react';
import { TourBackground } from './components/TourBackground.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { TourCinemaModal } from './components/TourCinemaModal.jsx';
import { TourTrack } from './components/TourTrack.jsx';
import { Story } from './components/Story.jsx';
import { Menu } from './components/Menu.jsx';
import { Gallery } from './components/Gallery.jsx';
import { Location } from './components/Location.jsx';
import { ReservationModal } from './components/ReservationModal.jsx';
import { LightboxModal } from './components/LightboxModal.jsx';
import { Footer } from './components/Footer.jsx';
import { globalAudioEngine } from './utils/audio.js';

export function App() {
  const [theme, setTheme] = useState('morning');
  const [activeStopIdx, setActiveStopIdx] = useState(0);
  const [isCinemaOpen, setIsCinemaOpen] = useState(false);
  const [isReserveOpen, setIsReserveOpen] = useState(false);
  const [reserveNotes, setReserveNotes] = useState('');
  const [lightbox, setLightbox] = useState({ isOpen: false, src: '', title: '' });
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  React.useEffect(() => {
    document.body.className = `light-theme-${theme}`;
  }, [theme]);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  }, []);

  const handleToggleAudio = useCallback(() => {
    const playing = globalAudioEngine.toggle();
    setIsAudioPlaying(playing);
    showToast(playing ? "🎵 Ambient cafe lo-fi atmosphere enabled" : "🔇 Ambient atmosphere muted");
  }, [showToast]);

  const handleSelectStop = useCallback((idx) => {
    setActiveStopIdx(idx);
    if (window.OverlayReact3D && window.OverlayReact3D.jumpToStop) {
      window.OverlayReact3D.jumpToStop(idx);
    }
  }, []);

  const handleJumpTo3D = useCallback((stopIdx) => {
    handleSelectStop(stopIdx);
    const el = document.getElementById('tour');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, [handleSelectStop]);

  const handleQuickPreorder = useCallback((itemName) => {
    setReserveNotes(`Pre-order item: ${itemName}`);
    setIsReserveOpen(true);
  }, []);

  const handleOpenLightbox = useCallback((src, title) => {
    setLightbox({ isOpen: true, src, title });
  }, []);

  return (
    <div className={`app-root theme-${theme}`}>
      
      {/* 1. Photorealistic 3D Background (Starts strictly at Frame 1 / Stop 01) */}
      <TourBackground 
        theme={theme}
        activeStop={activeStopIdx}
        onStopChange={setActiveStopIdx}
        isCinemaPlaying={isCinemaOpen}
      />

      {/* 2. Navigation Header */}
      <Navbar 
        onOpenReserve={() => { setReserveNotes(''); setIsReserveOpen(true); }}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
      />

      {/* 3. Main Content Flow */}
      <main>
        {/* Hero Section */}
        <Hero 
          onOpenCinema={() => setIsCinemaOpen(true)}
          onJumpToTour={() => handleSelectStop(0)}
        />

        {/* 3D Tour Track */}
        <TourTrack 
          activeStopIdx={activeStopIdx}
          onSelectStop={handleSelectStop}
          currentTheme={theme}
          onSetTheme={setTheme}
          onOpenReserve={() => { setReserveNotes(''); setIsReserveOpen(true); }}
        />

        {/* Seamless Content Flow & Transition into Footer */}
        <div className="content-wrapper">
          {/* Story Section */}
          <Story />

          {/* Curated Seasonal Menu */}
          <Menu onQuickPreorder={handleQuickPreorder} />

          {/* Visual Gallery */}
          <Gallery onOpenLightbox={handleOpenLightbox} />

          {/* Location & Opening Hours */}
          <Location onOpenReserve={() => { setReserveNotes(''); setIsReserveOpen(true); }} />
        </div>
      </main>

      {/* 4. Footer */}
      <Footer />

      {/* 5. 4K Cinema Tour Video Modal */}
      <TourCinemaModal 
        isOpen={isCinemaOpen}
        onClose={() => setIsCinemaOpen(false)}
        onJump3D={handleJumpTo3D}
        currentTheme={theme}
        onSetTheme={setTheme}
        onToggleAudio={handleToggleAudio}
      />

      {/* 6. Reservation & Pre-Order Modal */}
      <ReservationModal 
        isOpen={isReserveOpen}
        onClose={() => setIsReserveOpen(false)}
        initialNotes={reserveNotes}
        onSubmitSuccess={showToast}
      />

      {/* 7. Gallery Lightbox */}
      <LightboxModal 
        isOpen={lightbox.isOpen}
        imageSrc={lightbox.src}
        imageTitle={lightbox.title}
        onClose={() => setLightbox({ isOpen: false, src: '', title: '' })}
      />

      {/* 8. Toast Feedback */}
      {toastMsg && (
        <div className="toast-notification active" style={{ display: 'block' }}>
          {toastMsg}
        </div>
      )}

    </div>
  );
}
