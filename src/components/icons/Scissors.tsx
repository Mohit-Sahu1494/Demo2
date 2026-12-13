import type { IconProps } from '../../types';

export function Scissors({ className = '', size = 20 }: IconProps) {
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
      <circle cx="6.5" cy="7.5" r="2.75" />
      <circle cx="6.5" cy="16.5" r="2.75" />
      <path d="M8.8 9.2L20 18" />
      <path d="M8.8 14.8L20 6" />
    </svg>
  );
}
