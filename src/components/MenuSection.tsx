import { useMemo } from 'react';
import { Coffee, Search, X } from 'lucide-react';
import { MENU_CATEGORIES } from '../types/index.ts';
import type { CartItem, FilterCategory, MenuItem } from '../types/index.ts';
import { CategoryFilter } from './CategoryFilter.tsx';
import { MenuCard } from './MenuCard.tsx';

interface MenuSectionProps {
  items: MenuItem[];
  selectedCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartItems: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export const MenuSection = ({
  items,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartItems,
  onAddToCart,
  onUpdateQuantity,
}: MenuSectionProps) => {
  const allCategories: FilterCategory[] = useMemo(
    () => ['All', ...MENU_CATEGORIES],
    [],
  );

  const categoryCounts = useMemo(() => {
    const counts = { All: items.length } as Record<FilterCategory, number>;
    for (const category of MENU_CATEGORIES) {
      counts[category] = items.filter((item) => item.category === category).length;
    }
    return counts;
  }, [items]);

  const quantityMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of cartItems) {
      map.set(entry.item.id, entry.quantity);
    }
    return map;
  }, [cartItems]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [items, selectedCategory, searchQuery]);

  return (
    <section id="menu" className="section-padding menu-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Curated Culinary Menu</span>
          <h2 className="section-title">Crafted for Every Craving on the Road</h2>
          <p className="section-subtitle">
            From single-origin espresso and fragrant masala chai to wood-fired
            sourdough pizzas, dum biryani, and artisanal patisserie.
          </p>
        </div>

        <div className="menu-controls">
          <div className="menu-search-bar">
            <div className="search-input-wrap">
              <Search size={18} className="search-input-wrap__icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search espresso, biryani, margherita, tiramisu..."
                className="search-input"
                aria-label="Search menu items by name"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-input__clear"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <p className="menu-results-meta">
              Showing <strong>{filteredItems.length}</strong> of{' '}
              <strong>{items.length}</strong> handcrafted items
            </p>
          </div>

          <CategoryFilter
            categories={allCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
            categoryCounts={categoryCounts}
          />
        </div>

        {filteredItems.length === 0 ? (
          <div className="menu-empty">
            <Coffee size={36} color="var(--gold-deep)" style={{ margin: '0 auto' }} />
            <h3 className="menu-empty__title">No dishes match your search</h3>
            <p className="menu-empty__desc">
              Try searching for another dish or reset your category filter to
              explore all 68 items.
            </p>
            <button
              type="button"
              className="btn btn--espresso"
              onClick={() => {
                onSelectCategory('All');
                onSearchChange('');
              }}
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                quantity={quantityMap.get(item.id) ?? 0}
                onAddToCart={onAddToCart}
                onUpdateQuantity={onUpdateQuantity}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
