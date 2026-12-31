import { Award, Minus, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { FALLBACK_CAFE_IMAGE } from '../data/menuData.ts';
import type { MenuItem } from '../types/index.ts';

interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export const MenuCard = ({
  item,
  quantity,
  onAddToCart,
  onUpdateQuantity,
}: MenuCardProps) => {
  return (
    <article className="menu-card">
      <div className="menu-card__media">
        <img
          src={item.image}
          alt={item.name}
          className="menu-card__img"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_CAFE_IMAGE;
          }}
        />
        <div className="menu-card__badges">
          {(item.badge === 'Bestseller' || item.popular) && (
            <span className="menu-card__badge menu-card__badge--bestseller">
              <Award size={12} />
              {item.popular ? 'Popular' : 'Bestseller'}
            </span>
          )}
          {item.badge === 'Featured' && (
            <span className="menu-card__badge menu-card__badge--featured">
              <Sparkles size={12} />
              Featured
            </span>
          )}
          {item.isVeg !== undefined && (
            <span
              className={`diet-dot ${item.isVeg ? '' : 'diet-dot--nonveg'}`}
              title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
              aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            />
          )}
          {item.isAvailable === false && (
            <span className="menu-card__badge">Currently unavailable</span>
          )}
        </div>
      </div>

      <div className="menu-card__body">
        <span className="menu-card__category">{item.category}</span>
        <h3 className="menu-card__title">{item.name}</h3>
        <p className="menu-card__desc">{item.description}</p>

        <div className="menu-card__footer">
          <span className="menu-card__price">₹{item.price}</span>

          {quantity === 0 ? (
            <button
              type="button"
              className="add-btn"
              onClick={() => onAddToCart(item)}
              disabled={item.isAvailable === false}
            >
              <ShoppingBag size={15} />
              <span>{item.isAvailable === false ? 'Unavailable' : 'Add to Cart'}</span>
            </button>
          ) : (
            <div className="qty-stepper" aria-label={`Quantity for ${item.name}`}>
              <button
                type="button"
                className="qty-stepper__btn"
                onClick={() => onUpdateQuantity(item.id, -1)}
                aria-label={`Decrease quantity of ${item.name}`}
              >
                <Minus size={14} />
              </button>
              <span className="qty-stepper__value">{quantity}</span>
              <button
                type="button"
                className="qty-stepper__btn"
                onClick={() => onUpdateQuantity(item.id, 1)}
                aria-label={`Increase quantity of ${item.name}`}
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
