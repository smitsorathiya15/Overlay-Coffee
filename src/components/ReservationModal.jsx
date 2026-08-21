import React, { useState } from 'react';

export const ReservationModal = ({ isOpen, onClose, initialNotes = '', onSubmitSuccess }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00');
  const [type, setType] = useState('table');
  const [notes, setNotes] = useState(initialNotes);

  React.useEffect(() => {
    if (initialNotes) setNotes(initialNotes);
  }, [initialNotes]);

  React.useEffect(() => {
    if (isOpen && !date) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDate(tomorrow.toISOString().split('T')[0]);
    }
  }, [isOpen, date]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
    if (onSubmitSuccess) {
      onSubmitSuccess(`☕ Reservation confirmed for ${name || 'Guest'} on ${date} at ${time}!`);
    }
    setName('');
    setPhone('');
    setNotes('');
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h3>Reserve / Pre-Order</h3>
            <p>Book a tasting table or pre-order fresh canelés & whole beans.</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="reserve-name">Full Name</label>
                <input 
                  type="text" 
                  id="reserve-name" 
                  className="form-input" 
                  placeholder="e.g. Alex Smith" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="reserve-phone">Mobile / Contact</label>
                <input 
                  type="tel" 
                  id="reserve-phone" 
                  className="form-input" 
                  placeholder="+61 400 000 000" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="reserve-date">Date</label>
                <input 
                  type="date" 
                  id="reserve-date" 
                  className="form-input" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="reserve-time">Time Slot</label>
                <select 
                  id="reserve-time" 
                  className="form-select"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                >
                  <option value="08:00">08:00 AM — Morning Ritual</option>
                  <option value="09:30">09:30 AM — Peak Brew</option>
                  <option value="11:00">11:00 AM — Coffee & Pastry</option>
                  <option value="13:00">01:00 PM — Afternoon Filter</option>
                  <option value="14:30">02:30 PM — Quiet Interlude</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reserve-type">Experience Type</label>
              <select 
                id="reserve-type" 
                className="form-select"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="table">Tasting Table for 2–4 Guests</option>
                <option value="pourover">Single Origin Pour-Over Experience</option>
                <option value="pickup">Pre-Order Pastries / Beans Pick-Up</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reserve-notes">Special Requests / Pre-order Items</label>
              <textarea 
                id="reserve-notes" 
                className="form-textarea" 
                rows="2" 
                placeholder="e.g. 2x Canelés de Bordeaux, Oat milk preference..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.85rem', fontSize: '1rem' }}>
              Confirm Reservation & Pre-Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
