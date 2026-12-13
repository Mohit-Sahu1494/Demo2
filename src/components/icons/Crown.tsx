import type { IconProps } from '../../types';

export function Crown({ className = '', size = 20 }: IconProps) {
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
      <path d="M3 17l2-9 4.5 4L12 5l2.5 7L19 8l2 9H3z" />
      <path d="M4 20h16" />
    </svg>
  );
}
