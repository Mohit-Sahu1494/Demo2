import { ABOUT_CONTENT } from '../data/site';
import type { AboutHighlightIconName } from '../types';
import { Button } from './Button';
import { ImageSlot } from './ImageSlot';
import { SectionHeading } from './SectionHeading';
import { Check, Heart, Sparkle, Star } from './icons';

const HIGHLIGHT_ICONS: Record<AboutHighlightIconName, typeof Heart> = {
  Heart,
  Sparkle,
  Star,
  Check,
};

export interface AboutProps {
  aboutImage?: string;
}

/**
 * Two-column studio story card highlighting artistry, hygiene, and personalized care.
 */
export function About({ aboutImage = ABOUT_CONTENT.imageSrc }: AboutProps) {
  return (
    <section id="about" className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-8 rounded-lg border border-line bg-card p-5 shadow-soft sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11">
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-lg border border-line bg-cream/70 p-2.5">
              <ImageSlot
                src={aboutImage}
                alt={ABOUT_CONTENT.imageAlt}
                gradientClass={ABOUT_CONTENT.imageGradientClass}
                imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                className="h-72 w-full rounded-md border border-line sm:h-80 lg:h-[395px]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream/90 via-cream/45 to-transparent"
                />
                <p className="absolute top-5 left-5 max-w-[230px] -rotate-[4deg] font-script text-2xl leading-snug text-forest sm:text-3xl">
                  {ABOUT_CONTENT.scriptOverlay}
                </p>
                <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-cream/90 px-3 py-1 text-[11px] font-medium text-forest backdrop-blur-sm">
                  <Check size={12} className="text-gold" />
                  <span>100% Sterilised Tools</span>
                </div>
              </ImageSlot>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <SectionHeading
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.title}
            />

            <p className="mt-5 max-w-2xl border-l-2 border-gold/70 pl-4 text-sm leading-relaxed text-muted sm:text-[15.5px]">
              {ABOUT_CONTENT.description}
            </p>

            <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ABOUT_CONTENT.highlights.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.icon];
                return (
                  <li
                    key={item.label}
                    className="flex min-w-0 items-center gap-2.5 rounded-md border border-line bg-cream/70 px-3 py-3 transition-colors duration-200 hover:border-gold/60 hover:bg-blush/50"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blush text-gold">
                      <Icon size={14} />
                    </span>
                    <span className="text-xs font-medium leading-tight text-ink">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <Button href={ABOUT_CONTENT.ctaHref} variant="primary">
                {ABOUT_CONTENT.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
