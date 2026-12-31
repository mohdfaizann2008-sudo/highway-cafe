import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CartItem, MenuItem } from '../types/index.ts';
import { MenuCard } from './MenuCard.tsx';

interface FeaturedItemsProps {
  items: MenuItem[];
  cartItems: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export const FeaturedItems = ({
  items,
  cartItems,
  onAddToCart,
  onUpdateQuantity,
}: FeaturedItemsProps) => {
  const popularItems = items.filter((item) => item.popular).slice(0, 6);
  const quantities = new Map(
    cartItems.map(({ item, quantity }) => [item.id, quantity]),
  );

  return (
    <section className="section-padding featured-menu">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Traveller Favourites</span>
          <h2 className="section-title">A Few Reasons to Pull Over</h2>
          <p className="section-subtitle">
            Guest-loved plates and barista-crafted favourites, made fresh for
            the miles ahead.
          </p>
        </div>

        <div className="menu-grid">
          {popularItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              quantity={quantities.get(item.id) ?? 0}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
            />
          ))}
        </div>

        <div className="featured-menu__action">
          <Link to="/menu" className="btn btn--espresso">
            View the Full Menu <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
};
