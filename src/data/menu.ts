import { CategoryInfo, MenuItem } from '@/types';

/**
 * Exactly 8 Official Menu Categories with cinematic imagery placeholders
 */
export const menuCategories: CategoryInfo[] = [
  {
    slug: 'dosa-specials',
    name: 'Dosa Specials',
    subtitle: 'Golden Crepes & Chutneys',
    description: 'Crispy fermented crepes prepared with heritage batters and house-ground spiced fillings.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'idli-vada',
    name: 'Idli & Vada',
    subtitle: 'Steamed & Crispy Traditions',
    description: 'Fluffy steamed rice cakes and golden-crisp lentil doughnuts served with aromatic sambar.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'rice-meals',
    name: 'Rice & Meals',
    subtitle: 'Basmati & South Indian Feasts',
    description: 'Fragrant seasoned basmati rices and hearty South Indian thali meal platters.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'snacks-starters',
    name: 'Snacks & Starters',
    subtitle: 'Crunchy Evening Delights',
    description: 'Indo-Chinese delights, savory pastries, and crispy tea-time starters.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'north-indian-specials',
    name: 'North Indian Specials',
    subtitle: 'Rich Gravies & Paneer Gravy',
    description: 'Slow-simmered cottage cheese curries, rich dals, and authentic royal gravies.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'indian-breads',
    name: 'Indian Breads',
    subtitle: 'Clay Oven Rotis & Naans',
    description: 'Freshly baked tandoori naans, layered parathas, and wholesome soft chapatis.',
    image: '/images/food/indian-breads/tandoori-roti.webp',
  },
  {
    slug: 'tea-coffee',
    name: 'Tea & Coffee',
    subtitle: 'Fresh Filter Decoctions',
    description: 'Freshly pulled South Indian filter coffee and spiced Indian masala chais.',
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'beverages',
    name: 'Beverages',
    subtitle: 'Cool Refreshments & Shakes',
    description: 'Chilled freshly pressed citrus refreshments, thick shakes, and coolers.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
  },
];

/**
 * Suggested Draft Items (Unpublished).
 * Strictly kept unpublished (isPublished: false) with price: null
 * until the owner verifies the actual prices and menu cards.
 */
export const menuItems: MenuItem[] = [
  // 1. Dosa Specials
  { id: 'dosa-01', name: 'Plain Dosa', category: 'dosa-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'dosa-02', name: 'Masala Dosa', category: 'dosa-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'dosa-03', name: 'Onion Dosa', category: 'dosa-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'dosa-04', name: 'Mysore Dosa', category: 'dosa-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'dosa-05', name: 'Set Dosa', category: 'dosa-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },

  // 2. Idli & Vada
  { id: 'idli-01', name: 'Idli', category: 'idli-vada', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'vada-01', name: 'Medu Vada', category: 'idli-vada', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'idli-vada-01', name: 'Idli Vada Combo', category: 'idli-vada', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },

  // 3. Rice & Meals
  { id: 'rice-01', name: 'Veg Fried Rice', category: 'rice-meals', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'rice-02', name: 'Jeera Rice', category: 'rice-meals', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'rice-03', name: 'Veg Pulao', category: 'rice-meals', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'rice-04', name: 'Curd Rice', category: 'rice-meals', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'rice-05', name: 'South Indian Meals', category: 'rice-meals', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },

  // 4. Snacks & Starters
  { id: 'snack-01', name: 'Gobi Manchurian', category: 'snacks-starters', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'snack-02', name: 'Gobi 65', category: 'snacks-starters', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'snack-03', name: 'French Fries', category: 'snacks-starters', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'snack-04', name: 'Veg Sandwich', category: 'snacks-starters', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'snack-05', name: 'Spring Rolls', category: 'snacks-starters', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },

  // 5. North Indian Specials
  { id: 'ni-01', name: 'Paneer Butter Masala', category: 'north-indian-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'ni-02', name: 'Kaju Kurma', category: 'north-indian-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'ni-03', name: 'Dal Fry', category: 'north-indian-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'ni-04', name: 'Dal Tadka', category: 'north-indian-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'ni-05', name: 'Mixed Veg Curry', category: 'north-indian-specials', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },

  // 6. Indian Breads
  { id: 'bread-01', name: 'Butter Naan', category: 'indian-breads', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'bread-02', name: 'Plain Naan', category: 'indian-breads', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'bread-03', name: 'Tandoori Roti', category: 'indian-breads', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'bread-04', name: 'Chapati', category: 'indian-breads', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'bread-05', name: 'Paratha', category: 'indian-breads', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },

  // 7. Tea & Coffee
  { id: 'tea-01', name: 'Tea', category: 'tea-coffee', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'tea-02', name: 'Coffee', category: 'tea-coffee', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'tea-03', name: 'Filter Coffee', category: 'tea-coffee', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'tea-04', name: 'Masala Tea', category: 'tea-coffee', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },

  // 8. Beverages
  { id: 'bev-01', name: 'Fresh Lime Juice', category: 'beverages', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'bev-02', name: 'Cold Coffee', category: 'beverages', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'bev-03', name: 'Milkshakes', category: 'beverages', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
  { id: 'bev-04', name: 'Soft Drinks', category: 'beverages', description: null, price: null, image: null, isAvailable: true, isVegetarian: true, isBestseller: false, isPublished: false },
];
