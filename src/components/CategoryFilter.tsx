import type { FilterCategory } from '../types/index.ts';

interface CategoryFilterProps {
  categories: FilterCategory[];
  selectedCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  categoryCounts: Record<FilterCategory, number>;
}

export const CategoryFilter = ({
  categories,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}: CategoryFilterProps) => {
  return (
    <div
      className="category-filter"
      role="tablist"
      aria-label="Filter menu by category"
    >
      {categories.map((category) => {
        const isActive = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`category-pill ${isActive ? 'category-pill--active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            <span>{category}</span>
            <span className="category-pill__count">
              {categoryCounts[category] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
};
