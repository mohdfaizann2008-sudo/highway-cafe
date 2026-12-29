import { useState, type SubmitEvent } from 'react';
import { Calendar, Check, X } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (message: string) => void;
}

export const ReservationModal = ({
  isOpen,
  onClose,
  onShowToast,
}: ReservationModalProps) => {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-30');
  const [timeSlot, setTimeSlot] = useState('06:30 PM');
  const [guests, setGuests] = useState('2 Guests');
  const [seatingZone, setSeatingZone] = useState('Espresso Lounge');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = `RES-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedCode(code);
    onShowToast(`Table reserved! Reference ${code}`);
  };

  const handleClose = () => {
    setConfirmedCode(null);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Reserve a Table"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-card__header">
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '6px' }}>
              Table Reservation
            </span>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--espresso)' }}>
              Hold Your Sanctuary Table
            </h2>
          </div>

          <button
            type="button"
            className="icon-close"
            onClick={handleClose}
            aria-label="Close reservation modal"
          >
            <X size={18} />
          </button>
        </div>

        {confirmedCode ? (
          <div className="form-success">
            <div className="form-success__icon">
              <Check size={24} />
            </div>
            <h3
              style={{
                fontSize: '1.45rem',
                color: 'var(--espresso)',
                marginBottom: '8px',
              }}
            >
              Reservation Confirmed ({confirmedCode})
            </h3>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.94rem',
                marginBottom: '20px',
              }}
            >
              We look forward to welcoming <strong>{guestName}</strong> ({guests}) in our{' '}
              <strong>{seatingZone}</strong> on <strong>{date}</strong> at{' '}
              <strong>{timeSlot}</strong>.
            </p>
            <button
              type="button"
              className="btn btn--espresso"
              onClick={handleClose}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="res-name">Guest Name</label>
                <input
                  id="res-name"
                  type="text"
                  required
                  className="form-control"
                  placeholder="Vikramaditya Rao"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="res-phone">Mobile Number</label>
                <input
                  id="res-phone"
                  type="tel"
                  required
                  className="form-control"
                  placeholder="+91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="res-date">Arrival Date</label>
                <input
                  id="res-date"
                  type="date"
                  required
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="res-time">Preferred Time</label>
                <select
                  id="res-time"
                  className="form-control"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                >
                  <option value="08:00 AM">08:00 AM — Sunrise Breakfast</option>
                  <option value="11:30 AM">11:30 AM — Midday Espresso</option>
                  <option value="02:00 PM">02:00 PM — Lunch Pavilion</option>
                  <option value="06:30 PM">06:30 PM — Twilight Veranda</option>
                  <option value="09:00 PM">09:00 PM — Late Dinner</option>
                </select>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="res-guests">Party Size</label>
                <select
                  id="res-guests"
                  className="form-control"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="6 Guests">6 Guests</option>
                  <option value="8+ Convoy Table">8+ Convoy Table</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="res-zone">Seating Preference</label>
                <select
                  id="res-zone"
                  className="form-control"
                  value={seatingZone}
                  onChange={(e) => setSeatingZone(e.target.value)}
                >
                  <option value="Espresso Lounge">Espresso Lounge</option>
                  <option value="Sunlit Veranda Patio">Sunlit Veranda Patio</option>
                  <option value="Private Window Booth">Private Window Booth</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn--gold"
              style={{ width: '100%', marginTop: '6px' }}
            >
              <Calendar size={17} />
              <span>Confirm Table Reservation</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
