import { SERVICES, SERVICES_HEADER } from '../data/services';
import type { ServiceIconName } from '../types';
import { SectionHeading } from './SectionHeading';
import { Crown, Diamond, Flower, Scissors, Sparkle } from './icons';

const SERVICE_ICONS: Record<ServiceIconName, typeof Crown> = {
  Crown,
  Sparkle,
  Scissors,
  Diamond,
  Flower,
};

/**
 * Five-column service overview card overlapping the bottom edge of the hero banner.
 */
export function ServicesStrip() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 -mt-14 pb-6 md:-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="rounded-lg border border-line bg-card px-5 py-9 shadow-soft sm:px-10 sm:py-11">
          <div id="services-heading">
            <SectionHeading
              eyebrow={SERVICES_HEADER.eyebrow}
              title={SERVICES_HEADER.title}
              align="center"
            />
          </div>

          <div className="mt-9 grid grid-cols-2 border-t border-line lg:grid-cols-5 lg:border-t-0">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[service.icon];
              const isLast = index === SERVICES.length - 1;

              return (
                <div
                  key={service.id}
                  className={`group flex min-w-0 flex-col items-start border-b border-line py-5 transition-colors duration-200 hover:bg-blush/25 sm:px-4 lg:items-center lg:border-b-0 lg:border-r lg:px-5 lg:py-4 lg:text-center ${
                    index % 2 === 0 ? 'border-r pr-4 lg:border-r' : 'pl-4'
                  } ${
                    isLast
                      ? 'col-span-2 border-b-0 border-r-0 pl-0 pr-0 pt-5 pb-0 lg:col-span-1 lg:border-r-0 lg:px-5 lg:py-4'
                      : ''
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/35 bg-blush text-gold transition-all duration-200 group-hover:scale-105 group-hover:border-forest group-hover:bg-forest group-hover:text-gold">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 font-display text-[22px] font-semibold text-forest">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
