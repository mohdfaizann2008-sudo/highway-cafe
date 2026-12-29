import { useEffect, useState } from 'react';
import { Coffee, Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
}: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNavClick = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#home" className="navbar__brand" aria-label="Aurelia Highway Café Home">
            <span className="navbar__crest">
              <Coffee size={20} strokeWidth={1.8} />
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__title">Aurelia</span>
              <span className="navbar__tagline">Highway Café</span>
            </span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="navbar__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="navbar__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__reserve-btn"
              onClick={onOpenReservation}
            >
              Reserve Table
            </button>

            <button
              type="button"
              className="cart-trigger"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
            >
              <ShoppingBag size={18} />
              <span>Order</span>
              <span className="cart-trigger__badge">{cartCount}</span>
            </button>

            <button
              type="button"
              className="navbar__mobile-toggle"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {isMobileOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <button
            type="button"
            className="mobile-menu__close"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>

          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-menu__link"
              onClick={handleMobileNavClick}
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            className="btn btn--gold"
            onClick={() => {
              setIsMobileOpen(false);
              onOpenReservation();
            }}
          >
            Reserve a Table
          </button>
        </div>
      )}
    </>
  );
};
