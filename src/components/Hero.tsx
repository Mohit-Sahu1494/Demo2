import { HERO_CONTENT } from '../data/site';
import { Button } from './Button';
import { ImageSlot } from './ImageSlot';
import { ArrowRight, Sparkle } from './icons';

export interface HeroProps {
  heroImage?: string;
}

/**
 * Above-the-fold hero with layered palette gradients, editorial headline, CTAs,
 * studio stats, and an arch-framed portrait slot bounded strictly within max-w-7xl.
 */
export function Hero({ heroImage = HERO_CONTENT.imageSrc }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-hero-glow pt-10 pb-24 md:pt-14 md:pb-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/75 px-3.5 py-1.5">
            <Sparkle size={13} className="text-gold" />
            <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold">
              {HERO_CONTENT.eyebrow}
            </p>
          </div>

          <h1 className="mt-5 font-display text-[clamp(38px,5vw,60px)] font-semibold leading-[1.03] text-forest">
            {HERO_CONTENT.headlineTop}
            <span className="mt-1 block font-script text-[clamp(46px,6vw,70px)] font-normal leading-[1.04] text-ink">
              {HERO_CONTENT.headlineScript}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href={HERO_CONTENT.primaryCta.href} variant="primary" className="shadow-soft">
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight size={15} />
            </Button>
            <Button href={HERO_CONTENT.secondaryCta.href} variant="outline" className="bg-card/70">
              {HERO_CONTENT.secondaryCta.label}
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-3 divide-x divide-line rounded-lg border border-line bg-card/65 px-2 py-4 sm:max-w-lg">
            {HERO_CONTENT.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={index === 0 ? 'px-3 sm:px-4' : 'px-3 sm:px-4'}
              >
                <dt className="mt-0.5 text-[11px] leading-snug text-muted sm:text-xs">
                  {stat.label}
                </dt>
                <dd className="order-first font-display text-2xl font-semibold text-forest sm:text-[28px]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-w-0 lg:col-span-6 lg:flex lg:justify-end">
          <div className="w-full rounded-t-[180px] rounded-b-xl border border-gold/40 bg-card/60 p-2.5 shadow-soft lg:max-w-[490px]">
            <ImageSlot
              src={heroImage}
              alt={HERO_CONTENT.imageAlt}
              gradientClass={HERO_CONTENT.imageGradientClass}
              imgClassName="object-top transition-transform duration-700 hover:scale-[1.03]"
              loading="eager"
              className="h-80 w-full rounded-t-[170px] rounded-b-lg border border-line sm:h-[420px] lg:h-[470px]"
            >
              {heroImage ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-cream/95 via-cream/55 to-transparent lg:block"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-t-[156px] rounded-b-md border border-line/60"
                />
              )}

              <p className="pointer-events-none hidden max-w-[280px] text-right font-script text-[34px] leading-tight text-forest lg:absolute lg:right-5 lg:bottom-4 lg:block">
                {HERO_CONTENT.rightScript}
              </p>
            </ImageSlot>
          </div>
        </div>
      </div>
    </section>
  );
}
