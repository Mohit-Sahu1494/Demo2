interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Consistent editorial heading block with optional uppercase gold eyebrow and subtitle.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`${alignClass} ${className}`.trim()}>
      {eyebrow ? (
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-semibold leading-tight text-forest sm:text-[36px]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
