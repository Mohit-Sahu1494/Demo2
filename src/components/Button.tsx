import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'outline' | 'gold';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type AnchorButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-forest text-cream hover:bg-forest/90',
  outline: 'border border-line bg-transparent text-forest hover:bg-blush/60',
  gold: 'bg-gold text-forest hover:bg-gold/90',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-[12.5px] font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2';

/**
 * Shared button supporting anchor links and native buttons using only palette tokens.
 */
export function Button(props: ButtonProps) {
  const { variant = 'primary', className = '', children } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim();

  if (typeof props.href === 'string') {
    const { variant: _v, className: _c, children: _ch, ...anchorProps } = props;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { variant: _v, className: _c, children: _ch, type = 'button', ...buttonProps } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
