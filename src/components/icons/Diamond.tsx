import type { IconProps } from '../../types';

export function Diamond({ className = '', size = 20 }: IconProps) {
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
      <path d="M6.5 4h11l3.5 5-9 11L3 9l3.5-5z" />
      <path d="M3 9h18" />
      <path d="M9.5 4L8 9l4 11 4-11-1.5-5" />
    </svg>
  );
}
