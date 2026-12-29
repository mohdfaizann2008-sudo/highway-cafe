import { Coffee } from 'lucide-react';
import { FacebookIcon, InstagramIcon, TwitterIcon } from './SocialIcons.tsx';
import { MENU_CATEGORIES } from '../types/index.ts';
import type { FilterCategory } from '../types/index.ts';

interface FooterProps {
  onSelectCategory: (category: FilterCategory) => void;
  onShowToast: (message: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Special Offers', href: '#offers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact & Map', href: '#contact' },
];

export const Footer = ({ onSelectCategory, onShowToast }: FooterProps) => {
  const handleCategoryJump = (category: FilterCategory) => {
    onSelectCategory(category);
    const menuEl = document.getElementById('menu');
    menuEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <a href="#home" className="navbar__brand">
              <span className="navbar__crest">
                <Coffee size={20} strokeWidth={1.8} />
              </span>
              <span className="navbar__brand-text">
                <span className="navbar__title">Aurelia</span>
                <span className="navbar__tagline">Highway Café</span>
              </span>
            </a>

            <p className="footer__desc">
              A warm, unhurried roadside sanctuary offering single-origin
              roasts, sourdough pizzas, Indian classics, and thoughtful
              hospitality along NH-48.
            </p>

            <div className="social-row">
              <a
                href="#contact"
                className="social-btn"
                aria-label="Instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast('Follow @aureliahighwaycafe on Instagram');
                }}
              >
                <InstagramIcon size={16} />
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
                <FacebookIcon size={16} />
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
                <TwitterIcon size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Explore</h4>
            <ul className="footer__list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Menu Categories</h4>
            <ul className="footer__categories">
              {MENU_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    className="footer__link"
                    onClick={() => handleCategoryJump(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Visit &amp; Hours</h4>
            <div className="footer__info-item">
              <span className="footer__info-strong">Opening Hours</span>
              Daily: 06:00 AM — 11:30 PM
            </div>
            <div className="footer__info-item">
              <span className="footer__info-strong">Location</span>
              Milepost 108, NH-48 Luxury Pavilion, Lonavala Ridge, MH 410401
            </div>
            <div className="footer__info-item">
              <span className="footer__info-strong">Concierge &amp; Takeaway</span>
              +91 98204 10800 • concierge@aureliahighwaycafe.in
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Aurelia Highway Café. Crafted for the open road.</span>
          <span>All prices in INR (₹) • Freshly prepared to order</span>
        </div>
      </div>
    </footer>
  );
};
