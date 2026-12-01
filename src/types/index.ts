export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface OperatingHours {
  day: DayOfWeek;
  open: string | null;
  close: string | null;
  isClosed: boolean;
}

export interface SocialLinks {
  instagram: string | null;
  facebook: string | null;
  youtube: string | null;
  x: string | null;
}

export interface RestaurantAddress {
  landmark: string | null;
  building: string | null;
  street: string | null;
  area: string | null;
  city: string;
  state: string;
  postalCode: string | null;
  country: string;
  fullAddress: string;
  plusCode: string;
}

export interface ServiceOption {
  id: string;
  label: string;
  description: string;
  isAvailable: boolean;
}

export interface GoogleReviewsSummary {
  rating: number;
  totalReviews: number;
  source: string;
}

export interface RestaurantConfig {
  name: string;
  tagline: string;
  description: string;
  logo: {
    primary: string;
    monochrome: string | null;
    favicon: string;
  };
  contact: {
    phoneNumber: string | null;
    displayPhoneNumber: string | null;
    whatsappNumber: string | null;
    email: string | null;
  };
  address: RestaurantAddress;
  directionsUrl: string;
  hours: OperatingHours[];
  services: ServiceOption[];
  reviewsSummary: GoogleReviewsSummary;
  socials: SocialLinks;
}

export type MenuCategorySlug =
  | 'dosa-specials'
  | 'idli-vada'
  | 'rice-meals'
  | 'snacks-starters'
  | 'north-indian-specials'
  | 'indian-breads'
  | 'tea-coffee'
  | 'beverages';

export interface CategoryInfo {
  slug: MenuCategorySlug;
  name: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategorySlug;
  description: string | null;
  price: number | null;
  image: string | null;
  isAvailable: boolean;
  isVegetarian: boolean;
  isBestseller: boolean;
  isPublished: boolean;
}

export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'interior' | 'exterior' | 'atmosphere' | 'food';
  imagePath: string;
  caption: string;
}

export interface Testimonial {
  id: string;
  authorName: string;
  role: string | null;
  rating: number;
  comment: string;
  source: string;
  date: string | null;
  isVerified: boolean;
}
