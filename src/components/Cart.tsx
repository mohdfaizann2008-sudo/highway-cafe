import { useState, type SubmitEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { FALLBACK_CAFE_IMAGE } from '../data/menuData.ts';
import type { CartItem } from '../types/index.ts';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export const Cart = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartProps) => {
  const [guestName, setGuestName] = useState('');
  const [serviceMode, setServiceMode] = useState<'Lounge Table' | 'Highway Express Pickup'>(
    'Lounge Table',
  );
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0,
  );
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + taxes;

  const handlePlaceOrder = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const orderCode = `AHC-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderPlacedId(orderCode);
    onClearCart();
  };

  const handleClose = () => {
    setOrderPlacedId(null);
    onClose();
  };

  return (
    <div
      className="drawer-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Your Café Order"
    >
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer__header">
          <div>
            <h2 className="cart-drawer__title">Your Table Order</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Prepared fresh to order at Aurelia Kitchen
            </p>
          </div>
          <button
            type="button"
            className="icon-close"
            onClick={handleClose}
            aria-label="Close shopping cart"
          >
            <X size={18} />
          </button>
        </div>

        <div className="cart-drawer__body">
          {orderPlacedId ? (
            <div className="cart-empty">
              <div
                className="cart-empty__icon"
                style={{
                  backgroundColor: 'var(--espresso)',
                  color: 'var(--gold)',
                }}
              >
                <Check size={28} />
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  color: 'var(--espresso)',
                  marginBottom: '8px',
                }}
              >
                Order Confirmed
              </h3>
              <p
                style={{
                  color: 'var(--text-muted)',
                  marginBottom: '12px',
                  fontSize: '0.95rem',
                }}
              >
                Thank you{guestName ? `, ${guestName}` : ''}. Your order{' '}
                <strong>{orderPlacedId}</strong> for{' '}
                <strong>{serviceMode}</strong> is now being crafted by our
                baristas and chefs.
              </p>
              <button
                type="button"
                className="btn btn--espresso"
                onClick={handleClose}
              >
                Back to Aurelia
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty__icon">
                <ShoppingBag size={28} />
              </div>
              <h3
                style={{
                  fontSize: '1.45rem',
                  color: 'var(--espresso)',
                  marginBottom: '8px',
                }}
              >
                Your order tray is empty
              </h3>
              <p
                style={{
                  color: 'var(--text-muted)',
                  marginBottom: '22px',
                  fontSize: '0.94rem',
                }}
              >
                Add handcrafted coffees, wood-fired pizzas, or warm desserts
                from our menu to get started.
              </p>
              <Link
                to="/menu"
                className="btn btn--espresso"
                onClick={handleClose}
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <>
              {items.map(({ item, quantity }) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item__img"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_CAFE_IMAGE;
                    }}
                  />
                  <div className="cart-item__info">
                    <div className="cart-item__top">
                      <h4 className="cart-item__name">{item.name}</h4>
                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <p className="cart-item__unit">₹{item.price} each</p>

                    <div className="cart-item__bottom">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          className="qty-stepper__btn"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus size={13} />
                        </button>
                        <span className="qty-stepper__value">{quantity}</span>
                        <button
                          type="button"
                          className="qty-stepper__btn"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="cart-item__subtotal">
                        ₹{item.price * quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <form
                id="cart-checkout-form"
                onSubmit={handlePlaceOrder}
                style={{
                  marginTop: '20px',
                  paddingTop: '18px',
                  borderTop: '1px solid var(--border-warm)',
                }}
              >
                <div className="form-group">
                  <label htmlFor="cart-guest-name">Guest Name (Optional)</label>
                  <input
                    id="cart-guest-name"
                    type="text"
                    className="form-control"
                    placeholder="e.g., Kabir Sharma"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="cart-service-mode">Service Preference</label>
                  <select
                    id="cart-service-mode"
                    className="form-control"
                    value={serviceMode}
                    onChange={(e) =>
                      setServiceMode(
                        e.target.value as
                          | 'Lounge Table'
                          | 'Highway Express Pickup',
                      )
                    }
                  >
                    <option value="Lounge Table">Lounge Table Dining</option>
                    <option value="Highway Express Pickup">
                      Highway Express Pickup (Ready in 12 mins)
                    </option>
                  </select>
                </div>
              </form>
            </>
          )}
        </div>

        {items.length > 0 && !orderPlacedId && (
          <div className="cart-drawer__footer">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="cart-summary-row">
              <span>GST (5%)</span>
              <span>₹{taxes}</span>
            </div>
            <div className="cart-summary-row cart-summary-row--total">
              <span>Total Payable</span>
              <span>₹{total}</span>
            </div>

            <div className="cart-actions">
              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={onClearCart}
                style={{ padding: '13px 18px' }}
              >
                Clear
              </button>
              <button
                type="submit"
                form="cart-checkout-form"
                className="btn btn--gold"
                style={{ flex: 1 }}
              >
                Place Order • ₹{total}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
