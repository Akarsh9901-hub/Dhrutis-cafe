/**
 * Official Brand Identity Design Tokens
 * Dhruti's Cafe & Fine Dine
 *
 * Direction: Classic Gold + Premium Cinematic
 */

export const brandTokens = {
  colors: {
    // Official black and gold palette
    primaryBlack: '#080808',
    secondaryBlack: '#17130E',
    deepBlack: '#030303',
    cardBlack: '#120F0B',
    gold: '#C99A43',
    champagneGold: '#E7C477',
    antiqueGold: '#9B7428',
    primaryText: '#F8F4EC',
    secondaryText: '#B9AA91',
    mutedText: '#877B68',

    // Warm ivory section palette
    warmIvory: '#F5F0E8',
    warmIvoryDark: '#EAE1D2',
    warmIvoryText: '#261F17',

    // Borders & dividers
    borderGold: '#C99A43',
    borderMuted: 'rgba(201, 154, 67, 0.22)',
    borderSubtle: 'rgba(201, 154, 67, 0.12)',
    borderGlow: 'rgba(231, 196, 119, 0.45)',
  },
  typography: {
    headingSerif: 'var(--font-playfair), Georgia, serif',
    bodySans: 'var(--font-dm-sans), system-ui, sans-serif',
    accentSerif: 'var(--font-cormorant), Garamond, Georgia, serif',
  },
  layout: {
    containerWidths: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    defaultPadding: 'px-4 sm:px-6 lg:px-8',
  },
  transitions: {
    default: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
    slow: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;

export type BrandTokens = typeof brandTokens;
