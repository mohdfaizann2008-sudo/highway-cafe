import { useEffect, useState } from 'react';
import { Coffee, Menu, ShoppingBag, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About Us', href: '/about' },
  { label: 'Offers', href: '/offers' },
  { label: 'Contact', href: '/contact' },
];

export const Navbar = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
}: NavbarProps) => {
  const location = useLocation();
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
      <header
        className={`navbar ${
          isScrolled || location.pathname !== '/' ? 'navbar--scrolled' : ''
        }`}
      >
        <div className="container navbar__inner">
          <Link to="/" className="navbar__brand" aria-label="Aurelia Highway Café Home">
            <span className="navbar__crest">
              <Coffee size={20} strokeWidth={1.8} />
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__title">Aurelia</span>
              <span className="navbar__tagline">Highway Café</span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="navbar__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `navbar__link${isActive ? ' navbar__link--active' : ''}`
                    }
                    end={link.href === '/'}
                  >
                    {link.label}
                  </NavLink>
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
            <NavLink
              key={link.href}
              to={link.href}
              className="mobile-menu__link"
              onClick={handleMobileNavClick}
              end={link.href === '/'}
            >
              {link.label}
            </NavLink>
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
