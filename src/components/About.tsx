import { Armchair, Award, Coffee, Compass, Leaf } from 'lucide-react';
import { ABOUT_IMAGE, FALLBACK_CAFE_IMAGE } from '../data/menuData.ts';

const WHY_CHOOSE_PILLARS = [
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description:
      '48-hour fermented sourdough, heirloom produce, and zero-compromise farm dairy sourced daily.',
  },
  {
    icon: Coffee,
    title: 'Premium Coffee',
    description:
      'Single-origin Chikmagalur Arabica roasted in small batches and pulled on precision Italian machines.',
  },
  {
    icon: Armchair,
    title: 'Comfortable Seating',
    description:
      'Acoustic lounge armchairs, sunlit patio cabanas, and quiet workstation booths with fast Wi-Fi.',
  },
  {
    icon: Award,
    title: 'Quality Service',
    description:
      'Warm hospitality trained in fine-dining pacing—whether you stay for an hour or grab an express cup.',
  },
  {
    icon: Compass,
    title: 'Highway Oasis',
    description:
      'Landscaped courtyard, spotless restrooms, dedicated valet parking, and ultra-fast EV charging bays.',
  },
];

export const About = () => {
  return (
    <section id="about" className="section-padding about">
      <div className="container">
        <div className="about__grid">
          <div className="about__media">
            <img
              src={ABOUT_IMAGE}
              alt="Warm ambient dining room at Aurelia Highway Café"
              className="about__img-main"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_CAFE_IMAGE;
              }}
            />
            <div className="about__float-card">
              <div className="about__float-number">Mile 108</div>
              <p className="about__float-text">
                Designed as an architectural sanctuary where long drives slow
                down into memorable rituals.
              </p>
            </div>
          </div>

          <div className="about__body">
            <div className="section-header" style={{ marginBottom: '26px' }}>
              <span className="section-eyebrow">Our Story</span>
              <h2 className="section-title">
                Redefining Hospitality Along the Open Highway
              </h2>
            </div>

            <p>
              Born from a longing to replace hurried roadside pitstops with
              unhurried elegance, Aurelia Highway Café brings together an
              artisanal specialty roastery, wood-fired bakery, and contemporary
              Indian kitchen under one timber-and-brass pavilion.
            </p>
            <p>
              Whether you are chasing the dawn mist out of the city, pausing
              mid-journey with family, or lingering over tiramisu at twilight,
              every detail—from acoustic calm to freshly ground cardamom chai—is
              crafted to restore your spirit for the miles ahead.
            </p>

            <div className="about__stats">
              <div>
                <div className="about__stat-value">100%</div>
                <div className="about__stat-label">Single-Origin Arabica</div>
              </div>
              <div>
                <div className="about__stat-value">68+</div>
                <div className="about__stat-label">Handcrafted Dishes</div>
              </div>
              <div>
                <div className="about__stat-value">17.5 hrs</div>
                <div className="about__stat-label">Daily Sanctuary Hours</div>
              </div>
            </div>
          </div>
        </div>

        <div className="pillars">
          <div className="pillars__header">
            <div>
              <span className="section-eyebrow">Why Choose Us</span>
              <h3
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  color: 'var(--espresso)',
                }}
              >
                The Aurelia Standard of Care
              </h3>
            </div>
            <p style={{ color: 'var(--text-muted)', maxWidth: '420px' }}>
              Five pillars that turn a routine highway stop into the highlight of
              your trip.
            </p>
          </div>

          <div className="pillars__grid">
            {WHY_CHOOSE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="pillar-card">
                  <div className="pillar-card__icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>
                  <h4 className="pillar-card__title">{pillar.title}</h4>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
