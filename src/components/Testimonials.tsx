import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/menuData.ts';

export const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding testimonials">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Guest Impressions</span>
          <h2 className="section-title">Loved by Travellers &amp; Connoisseurs</h2>
          <p className="section-subtitle">
            Notes shared by road-trippers, espresso enthusiasts, and families
            who made Aurelia their signature stop.
          </p>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((review) => {
            const initials = review.name
              .split(' ')
              .filter((part) => /^[A-Za-z]/.test(part))
              .slice(0, 2)
              .map((part) => part[0])
              .join('');

            return (
              <article key={review.id} className="testimonial-card">
                <div>
                  <div
                    className="testimonial-card__stars"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star
                        key={index}
                        size={16}
                        fill="currentColor"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <p className="testimonial-card__quote">“{review.quote}”</p>
                </div>

                <div>
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--gold-deep)',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginBottom: '14px',
                    }}
                  >
                    Favorite: {review.favoriteOrder}
                  </p>

                  <div className="testimonial-card__author">
                    <div className="testimonial-card__avatar">{initials}</div>
                    <div>
                      <div className="testimonial-card__name">{review.name}</div>
                      <div className="testimonial-card__route">{review.route}</div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
