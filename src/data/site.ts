import type { AboutHighlight, HeroStat, NavLinkItem } from '../types';

export const BUSINESS_INFO = {
  brandName: 'Aarya',
  brandSubtitle: 'BEAUTY LOUNGE',
  fullName: 'Aarya Beauty Lounge',
  description:
    'A calm studio for bridal artistry, radiant skin care, and timeless hair styling.',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  email: 'hello@aaryabeautylounge.com',
  emailHref: 'mailto:hello@aaryabeautylounge.com',
  address: '14 Rose Garden Lane, Indiranagar, Bengaluru 560038',
  copyright: '© 2026 Aarya Beauty Lounge',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Looks', href: '#looks' },
  { label: 'Stories', href: '#stories' },
  { label: 'Contact', href: '#contact' },
];

export const NAV_CTA = {
  label: 'Book your look',
  href: '#booking',
} as const;

export const HERO_CONTENT = {
  eyebrow: 'BEAUTY · BRIDAL · SKIN · HAIR',
  headlineTop: 'Your Glow,',
  headlineScript: 'Made to Last',
  description:
    'Beautifully styled. Perfectly you. At Aarya we turn every occasion into a look you will love, with care for your skin and your comfort.',
  primaryCta: { label: 'Book appointment', href: '#booking' },
  secondaryCta: { label: 'See our looks', href: '#looks' },
  rightScript: 'Your Glow Deserves Something Extraordinary',
  imageSrc: '/images/hero-bride.jpg',
  imageAlt: 'Aarya Beauty Lounge bridal and beauty styling portrait',
  imageGradientClass:
    'bg-gradient-to-br from-cream/40 via-blush/50 to-tan/60',
  stats: [
    { value: '2,000+', label: 'Happy clients' },
    { value: '10+', label: 'Years of experience' },
    { value: '100%', label: 'Branded products' },
  ] satisfies HeroStat[],
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT AARYA',
  title: "More Than a Parlour, We're Your Beauty Partners",
  description:
    'Every appointment begins with listening. Our trained artists pair skin-first preparation with authentic branded products and hospital-grade sterilised tools, so you leave feeling poised, comfortable, and unmistakably yourself.',
  scriptOverlay: 'Because every detail matters...',
  imageSrc: '/images/about-studio.jpg',
  imageAlt: 'Inside Aarya Beauty Lounge studio with serene styling tools',
  imageGradientClass: 'bg-gradient-to-br from-blush via-tan to-gold/35',
  ctaLabel: 'Our story',
  ctaHref: '#stories',
  highlights: [
    { label: 'Personal care', icon: 'Heart' },
    { label: 'Creative looks', icon: 'Sparkle' },
    { label: 'Trusted brands', icon: 'Star' },
    { label: 'Clean & safe', icon: 'Check' },
  ] satisfies AboutHighlight[],
} as const;

export const BOOKING_CONTENT = {
  title: 'Your Glow Story Starts Here',
  subtitle:
    'Share your name and number to reserve a bridal consultation, trial, or studio session directly on WhatsApp.',
  nameLabel: 'Your name',
  namePlaceholder: 'Enter your full name',
  phoneLabel: 'Phone number',
  phonePlaceholder: '10-digit mobile number',
  submitLabel: 'Book on WhatsApp',
  rightScript: 'Together we make you glow',
} as const;

export const FOOTER_CONTENT = {
  quickLinksTitle: 'Quick Links',
  contactTitle: 'Get in Touch',
  newsletterTitle: 'Stay Inspired',
  newsletterSubtitle: 'Seasonal skincare notes and bridal booking dates.',
  newsletterEmailLabel: 'Email address',
  newsletterPlaceholder: 'you@example.com',
  newsletterButton: 'Join',
  newsletterThanks: 'Thank you for joining Aarya Beauty Lounge.',
} as const;
