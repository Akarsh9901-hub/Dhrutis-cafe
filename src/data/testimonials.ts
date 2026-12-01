import { Testimonial } from '@/types';

/**
 * Verified Google Reviews from Google Business Profile
 * Rating: 5.0/5 based on 3 Total Reviews.
 * Strictly using the exact visible customer feedback without embellishment.
 */
export const testimonials: Testimonial[] = [
  {
    id: 'rev-01',
    authorName: 'Verified Google Patron',
    role: 'Local Resident',
    rating: 5,
    comment: 'Best cafe in lingasgur No comments on services..',
    source: 'Google Review',
    date: 'Recent Visit',
    isVerified: true,
  },
  {
    id: 'rev-02',
    authorName: 'Verified Google Patron',
    role: 'Dining Guest',
    rating: 5,
    comment: 'Excellent taste of all dishes\nBest cafe for lingasugur 💯',
    source: 'Google Review',
    date: 'Recent Visit',
    isVerified: true,
  },
];
