import type { LookItem } from '../types';

export const LOOKS_HEADER = {
  title: 'Looks That Speak Your Style',
  subtitle: 'Curated signatures designed to complement your outfit, lighting, and comfort.',
  ctaLabel: 'Book a trial',
  ctaHref: '#booking',
} as const;

export const LOOKS: LookItem[] = [
  {
    id: 'royal-bridal',
    title: 'Royal Bridal',
    tags: ['Rich', 'Traditional', 'Bold'],
    gradientClass: 'bg-gradient-to-br from-forest/90 via-gold/45 to-tan',
    src: '/images/look-royal-bridal.jpg',
    alt: 'Royal Bridal makeup look featuring rich traditional tones',
  },
  {
    id: 'soft-glam',
    title: 'Soft Glam',
    tags: ['Dewy', 'Subtle', 'Elegant'],
    gradientClass: 'bg-gradient-to-br from-blush via-gold/40 to-tan',
    src: '/images/look-soft-glam.jpg',
    alt: 'Soft Glam makeup look with a dewy elegant finish',
  },
  {
    id: 'natural-glow',
    title: 'Natural Glow',
    tags: ['Fresh', 'Light', 'Easy'],
    gradientClass: 'bg-gradient-to-br from-cream via-blush to-gold/30',
    src: '/images/look-natural-glow.jpg',
    alt: 'Natural Glow look with fresh luminous skin',
  },
  {
    id: 'party-glam',
    title: 'Party Glam',
    tags: ['Shimmer', 'Fun', 'Modern'],
    gradientClass: 'bg-gradient-to-br from-tan via-gold/55 to-forest/40',
    src: '/images/look-party-glam.jpg',
    alt: 'Party Glam look with modern shimmer accents',
  },
  {
    id: 'festive-classic',
    title: 'Festive Classic',
    tags: ['Warm', 'Gold', 'Festive'],
    gradientClass: 'bg-gradient-to-br from-gold/60 via-tan to-blush',
    src: '/images/look-festive-classic.jpg',
    alt: 'Festive Classic look in warm gold tones',
  },
];
