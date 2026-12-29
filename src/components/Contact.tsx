import { useState, type SubmitEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FacebookIcon, InstagramIcon, TwitterIcon } from './SocialIcons.tsx';

interface ContactProps {
  onShowToast: (message: string) => void;
}

export const Contact = ({ onShowToast }: ContactProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    onShowToast('Message received! Our hospitality desk will reply shortly.');
  };

  const handleCopyLocation = async () => {
    const coords = 'NH-48 Milepost 108, Lonavala Pavilion, Maharashtra 410401';
    try {
      await navigator.clipboard.writeText(coords);
      onShowToast('Highway address copied to clipboard');
    } catch {
      onShowToast('Address: NH-48 Milepost 108, Lonavala Pavilion');
    }
  };

  return (
    <section id="contact" className="section-padding contact-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Location &amp; Concierge</span>
          <h2 className="section-title">Visit Us Along NH-48</h2>
          <p className="section-subtitle">
            Direct slip-road access, shaded valet parking, EV fast-chargers,
            and private lounge seating for groups or quiet stopovers.
          </p>
        </div>

        <div className="contact__grid">
          <div className="location-card">
            <div>
              <span
                style={{
                  fontSize: '0.74rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.18em',
                  color: 'var(--gold)',
                  display: 'block',
                  marginBottom: '8px',
                }}
              >
                Highway Pavilion Map
              </span>
              <h3 style={{ fontSize: '1.65rem', color: '#fffaf3', marginBottom: '18px' }}>
                Milepost 108 Sanctuary
              </h3>

              <div className="map-placeholder">
                <div className="map-placeholder__grid" />
                <div className="map-placeholder__route">
                  <span className="map-placeholder__highway">NH-48 • EXIT 108B</span>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--text-light-muted)',
                    }}
                  >
                    18.7557° N, 73.4091° E
                  </span>
                </div>

                <div className="map-placeholder__pin">
                  <div className="map-placeholder__pin-icon">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: '#fffaf3' }}>
                      Aurelia Highway Café &amp; Roastery
                    </div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--text-light-muted)',
                      }}
                    >
                      Northbound Service Boulevard, Lonavala Corridor
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="location-details">
              <div className="location-detail">
                <MapPin size={18} className="location-detail__icon" />
                <div>
                  <div className="location-detail__label">Address</div>
                  <p className="location-detail__value">
                    Milepost 108, NH-48 Luxury Pavilion, Lonavala Ridge, MH 410401
                  </p>
                </div>
              </div>

              <div className="location-detail">
                <Clock size={18} className="location-detail__icon" />
                <div>
                  <div className="location-detail__label">Opening Hours</div>
                  <p className="location-detail__value">
                    Monday – Sunday
                    <br />
                    06:00 AM – 11:30 PM
                  </p>
                </div>
              </div>

              <div className="location-detail">
                <Phone size={18} className="location-detail__icon" />
                <div>
                  <div className="location-detail__label">Concierge Line</div>
                  <p className="location-detail__value">+91 98204 10800</p>
                </div>
              </div>

              <div className="location-detail">
                <Mail size={18} className="location-detail__icon" />
                <div>
                  <div className="location-detail__label">Hospitality Email</div>
                  <p className="location-detail__value">
                    concierge@aureliahighwaycafe.in
                  </p>
                </div>
              </div>
            </div>

            <div className="location-actions">
              <button
                type="button"
                className="btn btn--gold"
                style={{ padding: '11px 20px', fontSize: '0.86rem' }}
                onClick={handleCopyLocation}
              >
                <Copy size={15} />
                <span>Copy Address</span>
              </button>

              <div className="social-row" aria-label="Social media channels">
                <a
                  href="#contact"
                  className="social-btn"
                  aria-label="Instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    onShowToast('Follow @aureliahighwaycafe on Instagram');
                  }}
                >
                  <InstagramIcon size={17} />
                </a>
                <a
                  href="#contact"
                  className="social-btn"
                  aria-label="Facebook"
                  onClick={(e) => {
                    e.preventDefault();
                    onShowToast('Connect with Aurelia Highway Café on Facebook');
                  }}
                >
                  <FacebookIcon size={17} />
                </a>
                <a
                  href="#contact"
                  className="social-btn"
                  aria-label="Twitter"
                  onClick={(e) => {
                    e.preventDefault();
                    onShowToast('Follow @aureliacafe on X / Twitter');
                  }}
                >
                  <TwitterIcon size={17} />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3 className="contact-form-card__title">Write to Our Concierge</h3>
            <p className="contact-form-card__sub">
              Planning a convoy stopover, private dining table, or bespoke
              catering hamper? Send us a note.
            </p>

            {submitted ? (
              <div className="form-success">
                <div className="form-success__icon">
                  <Check size={24} />
                </div>
                <h4
                  style={{
                    fontSize: '1.35rem',
                    color: 'var(--espresso)',
                    marginBottom: '8px',
                  }}
                >
                  Thank you, {name || 'Traveller'}
                </h4>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.94rem',
                    marginBottom: '20px',
                  }}
                >
                  Your inquiry has been logged with our Milepost 108 desk. We
                  will reach out shortly at {email || 'your email'}.
                </p>
                <button
                  type="button"
                  className="btn btn--espresso"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="form-control"
                      placeholder="Ananya Deshmukh"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      className="form-control"
                      placeholder="+91 98XXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    required
                    className="form-control"
                    placeholder="Tell us about your upcoming journey, seating preference, or feedback..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn--espresso" style={{ width: '100%' }}>
                  <Send size={16} />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
