import { RestaurantConfig } from '@/types';

/**
 * Official Central Business Information for Dhruti's Cafe and Fine Dine
 * Strict adherence: Verified info only; unverified values are kept as null.
 */
export const restaurantConfig: RestaurantConfig = {
  name: "Dhruti's Cafe and Fine Dine",
  tagline: 'Where Every Meal Becomes a Memory',
  description:
    'Situated on the Raichur - Bagalkote Road in Lingsugur, Dhruti’s Cafe and Fine Dine brings authentic culinary artistry, pure regional tastes, and a peaceful fine dining retreat to the heart of Karnataka.',
  logo: {
    primary: '/images/brand/logo.svg',
    monochrome: null,
    favicon: '/favicon.ico',
  },
  contact: {
    phoneNumber: null,
    displayPhoneNumber: null,
    whatsappNumber: null,
    email: null,
  },
  address: {
    landmark: 'Laxmi Temple, near Raichur - Bagalkote Road',
    building: 'Angadi Comfort',
    street: 'Raichur - Bagalkote Road',
    area: null,
    city: 'Lingsugur',
    state: 'Karnataka',
    postalCode: '584122',
    country: 'India',
    fullAddress:
      'Laxmi Temple, Angadi Comfort, near Raichur - Bagalkote Road, Lingsugur, Karnataka 584122, India',
    plusCode: '5G3J+VR Lingsugur, Karnataka',
  },
  // Exact Google Maps directions link based on verified address & Plus Code
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=5G3J%2BVR+Lingsugur,+Karnataka',
  hours: [
    { day: 'Sunday', open: '7:00 AM', close: '11:30 PM', isClosed: false },
    { day: 'Monday', open: '7:00 AM', close: '11:30 PM', isClosed: false },
    { day: 'Tuesday', open: '7:00 AM', close: '11:30 PM', isClosed: false },
    { day: 'Wednesday', open: '7:00 AM', close: '10:30 PM', isClosed: false },
    { day: 'Thursday', open: '7:00 AM', close: '11:30 PM', isClosed: false },
    { day: 'Friday', open: '7:00 AM', close: '11:30 PM', isClosed: false },
    { day: 'Saturday', open: '7:00 AM', close: '11:30 PM', isClosed: false },
  ],
  services: [
    {
      id: 'dine-in',
      label: 'Dine-in',
      description: 'Sophisticated restaurant ambiance with dedicated table hospitality.',
      isAvailable: true,
    },
    {
      id: 'takeaway',
      label: 'Takeaway',
      description: 'Carefully packaged fresh orders prepared for convenient pickup.',
      isAvailable: true,
    },
    {
      id: 'delivery',
      label: 'Delivery',
      description: 'Service listed by establishment for surrounding local destinations.',
      isAvailable: true,
    },
    {
      id: 'drive-through',
      label: 'Drive-through',
      description: 'Seamless vehicle service for commuters along the highway corridor.',
      isAvailable: true,
    },
    {
      id: 'curbside-pickup',
      label: 'Curbside Pickup',
      description: 'Fresh order hand-off directly to your vehicle at Angadi Comfort.',
      isAvailable: true,
    },
  ],
  reviewsSummary: {
    rating: 5.0,
    totalReviews: 3,
    source: 'Google Business Profile',
  },
  socials: {
    instagram: null,
    facebook: null,
    youtube: null,
    x: null,
  },
};
