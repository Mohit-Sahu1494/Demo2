import { LOOKS, LOOKS_HEADER } from '../data/looks';
import { ImageSlot } from './ImageSlot';
import { SectionHeading } from './SectionHeading';
import { ArrowRight } from './icons';

/**
 * Five-card showcase of signature makeup and styling aesthetics.
 */
export function Looks() {
  return (
    <section id="looks" className="py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            title={LOOKS_HEADER.title}
            subtitle={LOOKS_HEADER.subtitle}
          />
          <a
            href={LOOKS_HEADER.ctaHref}
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-forest"
          >
            <span>{LOOKS_HEADER.ctaLabel}</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5">
          {LOOKS.map((look, index) => {
            const isLast = index === LOOKS.length - 1;
            const lookNumber = String(index + 1).padStart(2, '0');
            return (
              <article
                key={look.id}
                className={`group flex min-w-0 flex-col rounded-lg border border-line bg-card p-3 transition-all duration-200 hover:-translate-y-1 hover:border-gold/70 hover:shadow-soft ${
                  isLast ? 'col-span-2 lg:col-span-1' : ''
                }`}
              >
                <ImageSlot
                  src={look.src}
                  alt={look.alt}
                  gradientClass={look.gradientClass}
                  imgClassName="object-top transition-transform duration-500 group-hover:scale-[1.05]"
                  className="h-48 w-full rounded-md sm:h-56"
                >
                  <span className="absolute top-2.5 left-2.5 rounded-full border border-line/80 bg-cream/90 px-2 py-0.5 font-display text-xs font-semibold tracking-wider text-forest backdrop-blur-sm">
                    {lookNumber}
                  </span>
                </ImageSlot>

                <div className="mt-3.5 flex flex-1 flex-col">
                  <h3 className="font-display text-xl font-semibold text-forest">
                    {look.title}
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {look.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded bg-blush/85 px-2 py-0.5 text-[11px] font-medium text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#booking"
                    className="mt-4 inline-flex items-center gap-1 border-t border-line pt-2.5 text-[11.5px] font-medium text-forest transition-colors group-hover:text-gold"
                  >
                    <span>Book this look</span>
                    <ArrowRight size={13} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
