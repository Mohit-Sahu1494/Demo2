import type { TestimonialItem } from '../types';

export const STORIES_CONTENT = {
  title: 'Real Stories, Beautiful Moments',
  subtitle:
    'Thoughtful artistry and calm mornings remembered by brides, families, and regular guests.',
  ctaLabel: 'Read more stories',
  polaroidCaption: 'Glowing together',
  polaroidSrc: '/images/stories-polaroid.jpg',
  polaroidAlt: 'Bride and stylist sharing a calm moment before the ceremony',
  polaroidGradientClass: 'bg-gradient-to-br from-tan via-blush to-gold/45',
} as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'ananya-mehta',
    quote:
      'My bridal look felt weightless from morning pheras till midnight. Every detail was gentle on my sensitive skin and looked effortless in every photograph.',
    author: 'Ananya Mehta',
    role: 'Bridal Client',
    initial: 'A',
  },
  {
    id: 'priya-kulkarni',
    quote:
      'The team made my sister and me feel completely at ease. My soft glam stayed fresh through hours of dancing without ever feeling heavy or cakey.',
    author: 'Priya Kulkarni',
    role: 'Sangeet & Reception',
    initial: 'P',
  },
  {
    id: 'ritika-sharma',
    quote:
      'From the pre-bridal facials to the final hair pinning, Aarya feels like a peaceful sanctuary. Their hygiene and product quality are unmatched.',
    author: 'Ritika Sharma',
    role: 'Skin & Bridal Package',
    initial: 'R',
  },
  {
    id: 'meera-nair',
    quote:
      'I booked a festive drape and subtle glow look and received endless compliments. They truly listen to what feels natural on you.',
    author: 'Meera Nair',
    role: 'Festive Styling',
    initial: 'M',
  },
];
