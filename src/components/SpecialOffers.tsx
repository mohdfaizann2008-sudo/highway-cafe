import { ShoppingBag, Sparkles } from 'lucide-react';
import { FALLBACK_CAFE_IMAGE, SPECIAL_OFFERS } from '../data/menuData.ts';
import type { SpecialOffer } from '../types/index.ts';

interface SpecialOffersProps {
  onAddOfferCombo: (offer: SpecialOffer) => void;
}

export const SpecialOffers = ({ onAddOfferCombo }: SpecialOffersProps) => {
  return (
    <section id="offers" className="section-padding offers">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Chef’s Curated Combos</span>
          <h2 className="section-title">Signature Highway Pairings</h2>
          <p className="section-subtitle">
            Thoughtfully composed coffee and dining sets designed for solo
            cruisers, couples, and road-tripping families.
          </p>
        </div>

        <div className="offers__grid">
          {SPECIAL_OFFERS.map((offer) => (
            <article key={offer.id} className="offer-card">
              <div className="offer-card__media">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="offer-card__img"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_CAFE_IMAGE;
                  }}
                />
                <span className="offer-card__tag">
                  <Sparkles size={11} style={{ display: 'inline', marginRight: '5px' }} />
                  {offer.tag}
                </span>
              </div>

              <div className="offer-card__body">
                <h3 className="offer-card__title">{offer.title}</h3>
                <p className="offer-card__desc">{offer.description}</p>

                <div className="offer-card__footer">
                  <div className="offer-card__pricing">
                    <span className="offer-card__price">₹{offer.price}</span>
                    <span className="offer-card__original">
                      ₹{offer.originalPrice}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn--gold"
                    style={{ padding: '10px 18px', fontSize: '0.84rem' }}
                    onClick={() => onAddOfferCombo(offer)}
                  >
                    <ShoppingBag size={15} />
                    <span>Add Combo</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
