import type { ServiceItem } from '../types';

export const SERVICES_HEADER = {
  eyebrow: 'WHAT WE DO',
  title: 'Our Beauty Services',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    description: 'Bespoke HD and airbrush finishes crafted for your ceremony.',
    icon: 'Crown',
  },
  {
    id: 'facial-skin',
    title: 'Facial & Skin',
    description: 'Gentle glow facials and rituals tailored to your skin type.',
    icon: 'Sparkle',
  },
  {
    id: 'hair-studio',
    title: 'Hair Studio',
    description: 'Precision cuts, botanical spas, and timeless bridal updos.',
    icon: 'Scissors',
  },
  {
    id: 'nails',
    title: 'Nails',
    description: 'Clean manicures, soft extensions, and delicate bridal nail art.',
    icon: 'Diamond',
  },
  {
    id: 'mehendi',
    title: 'Mehendi',
    description: 'Fine organic henna patterns with rich, lasting natural stain.',
    icon: 'Flower',
  },
];
