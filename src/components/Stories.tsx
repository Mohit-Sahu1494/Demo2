import { useState } from 'react';
import { STORIES_CONTENT, TESTIMONIALS } from '../data/testimonials';
import { Button } from './Button';
import { ImageSlot } from './ImageSlot';
import { SectionHeading } from './SectionHeading';
import { ChevronLeft, ChevronRight } from './icons';

export interface StoriesProps {
  polaroidImage?: string;
}

/**
 * Blush testimonial showcase with interactive story cycling and decorative polaroid card.
 */
export function Stories({ polaroidImage = STORIES_CONTENT.polaroidSrc }: StoriesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <section id="stories" className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-8 overflow-hidden rounded-lg border border-line bg-blush px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-4">
            <SectionHeading
              title={STORIES_CONTENT.title}
              subtitle={STORIES_CONTENT.subtitle}
            />
            <div className="mt-6">
              <Button variant="primary" onClick={handleNext}>
                {STORIES_CONTENT.ctaLabel}
              </Button>
            </div>
          </div>

          <div className="flex min-w-0 items-center gap-6 lg:col-span-8">
            <article
              className="min-w-0 flex-1 rounded-lg border border-line bg-card p-6 shadow-soft sm:p-8"
              aria-live="polite"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest font-display text-lg font-semibold text-gold"
                  >
                    {activeTestimonial.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gold">
                      {activeTestimonial.author}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {activeTestimonial.role}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous client story"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-forest transition-colors hover:bg-blush"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next client story"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-forest transition-colors hover:bg-blush"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-5">
                <span
                  aria-hidden="true"
                  className="block font-display text-4xl leading-none text-gold/60"
                >
                  “
                </span>
                <blockquote className="-mt-2 font-display text-xl italic leading-relaxed text-forest sm:text-[22px]">
                  {activeTestimonial.quote}”
                </blockquote>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {TESTIMONIALS.map((item, idx) => (
                    <span
                      key={item.id}
                      className={`h-1.5 rounded-full transition-all duration-200 ${
                        idx === activeIndex ? 'w-6 bg-gold' : 'w-1.5 bg-line'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[11px] font-medium tracking-wider text-muted">
                  {activeIndex + 1} / {TESTIMONIALS.length}
                </p>
              </div>
            </article>

            <div className="hidden w-56 shrink-0 pr-2 md:block">
              <div className="relative rotate-[2.5deg] rounded-md border border-line bg-card p-3 pb-4 shadow-polaroid transition-transform duration-300 hover:rotate-0">
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-1/2 h-3.5 w-14 -translate-x-1/2 -rotate-2 rounded-sm bg-tan/80"
                />
                <ImageSlot
                  src={polaroidImage}
                  alt={STORIES_CONTENT.polaroidAlt}
                  gradientClass={STORIES_CONTENT.polaroidGradientClass}
                  imgClassName="object-top"
                  className="h-48 w-full rounded-sm"
                />
                <p className="mt-3 text-center font-script text-2xl text-forest">
                  {STORIES_CONTENT.polaroidCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
