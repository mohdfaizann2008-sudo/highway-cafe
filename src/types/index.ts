export const MENU_CATEGORIES = [
  'Coffee',
  'Tea',
  'Burgers & Sandwiches',
  'Pizza',
  'Pasta',
  'Starters',
  'Main Course',
  'Desserts',
  'Milkshakes & Beverages',
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export const PRODUCT_CATEGORIES = [
  'Burgers',
  'Pizza',
  'Sandwiches',
  'Pasta',
  'Starters',
  'Desserts',
  'Coffee',
  'Cold Beverages',
  'Milkshakes',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type FilterCategory = 'All' | MenuCategory | ProductCategory;

export type MenuBadge = 'Bestseller' | 'Featured';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory | ProductCategory;
  price: number;
  description: string;
  image: string;
  isVeg?: boolean;
  badge?: MenuBadge;
  popular?: boolean;
  isAvailable?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface SpecialOffer {
  id: string;
  title: string;
  tag: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  comboItemIds: string[];
}

export interface GalleryImage {
  id: string;
  title: string;
  tag: string;
  image: string;
  layout?: 'tall' | 'wide' | 'standard';
}

export interface Testimonial {
  id: string;
  name: string;
  route: string;
  rating: number;
  quote: string;
  favoriteOrder: string;
}
