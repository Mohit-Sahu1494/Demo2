export interface IconProps {
  className?: string;
  size?: number;
}

export type ServiceIconName =
  | 'Crown'
  | 'Sparkle'
  | 'Scissors'
  | 'Diamond'
  | 'Flower';

export type AboutHighlightIconName =
  | 'Heart'
  | 'Sparkle'
  | 'Star'
  | 'Check';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}

export interface LookItem {
  id: string;
  title: string;
  tags: string[];
  gradientClass: string;
  src?: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  initial: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface AboutHighlight {
  label: string;
  icon: AboutHighlightIconName;
}
