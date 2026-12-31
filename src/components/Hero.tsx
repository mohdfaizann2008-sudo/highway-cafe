import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FALLBACK_CAFE_IMAGE, HERO_IMAGE } from '../data/menuData.ts';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero = ({ onOpenReservation }: HeroProps) => {
  return (
    <section id="home" className="hero">
      <img
        src={HERO_IMAGE}
        alt="Aurelia Highway Café warm luxury interior with espresso bar and lounge seating"
        className="hero__bg"
        onError={(e) => {
          e.currentTarget.src = FALLBACK_CAFE_IMAGE;
        }}
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container">
        <div className="hero__content">
          <div className="hero__badge">
            <Sparkles size={14} />
            <span>NH-48 Milepost 108 • Artisanal Roastery &amp; Kitchen</span>
          </div>

          <h1 className="hero__title">A Perfect Stop Along Your Journey.</h1>

          <p className="hero__subtitle">
            Exceptional food, handcrafted coffee and unforgettable moments.
          </p>

          <div className="hero__cta-group">
            <Link to="/menu" className="btn btn--gold">
              <span>Explore Our Menu</span>
              <ArrowRight size={18} />
            </Link>

            <button
              type="button"
              className="btn btn--outline-light"
              onClick={onOpenReservation}
            >
              <Calendar size={18} />
              <span>Reserve a Table</span>
            </button>
          </div>

          <div className="hero__highlights">
            <div>
              <span className="hero__highlight-label">Single-Origin Roast</span>
              <span className="hero__highlight-value">Chikmagalur Estates</span>
            </div>
            <div>
              <span className="hero__highlight-label">Open Daily</span>
              <span className="hero__highlight-value">06:00 AM — 11:30 PM</span>
            </div>
            <div>
              <span className="hero__highlight-label">Highway Sanctuary</span>
              <span className="hero__highlight-value">EV Bays &amp; Valet Lounge</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
