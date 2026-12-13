import type { IconProps } from '../../types';

export function Heart({ className = '', size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 20s-7-4.5-8.6-8.9C2.2 7.8 4.4 4.5 7.7 4.5c2 0 3.4 1.1 4.3 2.5.9-1.4 2.3-2.5 4.3-2.5 3.3 0 5.5 3.3 4.3 6.6C19 15.5 12 20 12 20z" />
    </svg>
  );
}
