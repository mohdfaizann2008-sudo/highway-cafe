import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import { About } from './components/About.tsx';
import { Cart } from './components/Cart.tsx';
import { Contact } from './components/Contact.tsx';
import { Footer } from './components/Footer.tsx';
import { FeaturedItems } from './components/FeaturedItems.tsx';
import { Gallery } from './components/Gallery.tsx';
import { Hero } from './components/Hero.tsx';
import { MenuSection } from './components/MenuSection.tsx';
import { Navbar } from './components/Navbar.tsx';
import { ReservationModal } from './components/ReservationModal.tsx';
import { SpecialOffers } from './components/SpecialOffers.tsx';
import { Testimonials } from './components/Testimonials.tsx';
import productsData from './data/products.json';
import { PRODUCT_CATEGORIES } from './types/index.ts';
import type {
  CartItem,
  FilterCategory,
  MenuItem,
  ProductCategory,
  SpecialOffer,
} from './types/index.ts';

const PRODUCT_CATEGORY_SET: ReadonlySet<string> = new Set(PRODUCT_CATEGORIES);
const isProductCategory = (category: string): category is ProductCategory =>
  PRODUCT_CATEGORY_SET.has(category);

const MENU_ITEMS: MenuItem[] = productsData.map((item) => {
  if (!isProductCategory(item.category)) {
    throw new Error(`Unsupported product category: ${item.category}`);
  }
  return { ...item, category: item.category };
});

const App = () => {
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems],
  );

  const handleAddToCart = useCallback(
    (item: MenuItem) => {
      setCartItems((prev) => {
        const existing = prev.find((entry) => entry.item.id === item.id);
        if (existing) {
          return prev.map((entry) =>
            entry.item.id === item.id
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry,
          );
        }
        return [...prev, { item, quantity: 1 }];
      });
      showToast(`Added ${item.name} to your tray`);
    },
    [showToast],
  );

  const handleUpdateQuantity = useCallback((itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleAddOfferCombo = useCallback(
    (offer: SpecialOffer) => {
      const comboMenuItem: MenuItem = {
        id: offer.id,
        name: `${offer.title} (Combo)`,
        category: 'Coffee',
        price: offer.price,
        description: offer.description,
        image: offer.image,
        isVeg: offer.id !== 'offer-twilight-feast',
        badge: 'Featured',
      };
      handleAddToCart(comboMenuItem);
      setIsCartOpen(true);
    },
    [handleAddToCart],
  );

  return (
    <div className="app-shell">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero onOpenReservation={() => setIsReservationOpen(true)} />
                <FeaturedItems
                  items={MENU_ITEMS}
                  cartItems={cartItems}
                  onAddToCart={handleAddToCart}
                  onUpdateQuantity={handleUpdateQuantity}
                />
                <section className="home-promo">
                  <div className="container home-promo__inner">
                    <div>
                      <span className="section-eyebrow">A little more to love</span>
                      <h2>Make the miles memorable.</h2>
                      <p>
                        Discover seasonal pairings and thoughtful offers from
                        the Aurelia kitchen.
                      </p>
                    </div>
                    <Link to="/offers" className="btn btn--gold">
                      Explore Offers
                    </Link>
                  </div>
                </section>
                <Testimonials />
              </>
            }
          />
          <Route
            path="/menu"
            element={
              <MenuSection
                items={MENU_ITEMS}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
              />
            }
          />
          <Route
            path="/about"
            element={
              <>
                <About />
                <Gallery />
                <Testimonials />
              </>
            }
          />
          <Route
            path="/offers"
            element={<SpecialOffers onAddOfferCombo={handleAddOfferCombo} />}
          />
          <Route path="/contact" element={<Contact onShowToast={showToast} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onSelectCategory={setSelectedCategory} onShowToast={showToast} />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        onShowToast={showToast}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={16} color="var(--gold)" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default App;
