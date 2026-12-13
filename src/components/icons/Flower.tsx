import type { IconProps } from '../../types';

export function Flower({ className = '', size = 20 }: IconProps) {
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
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 9.5C10.2 6.8 10.6 3.5 12 3c1.4.5 1.8 3.8 0 6.5z" />
      <path d="M12 14.5c1.8 2.7 1.4 6 0 6.5-1.4-.5-1.8-3.8 0-6.5z" />
      <path d="M9.5 12C6.8 13.8 3.5 13.4 3 12c.5-1.4 3.8-1.8 6.5 0z" />
      <path d="M14.5 12c2.7-1.8 6-1.4 6.5 0-.5 1.4-3.8 1.8-6.5 0z" />
      <path d="M10.2 10.2C7.4 9.5 5.4 7 5.8 5.8c1.2-.4 3.7 1.6 4.4 4.4z" />
      <path d="M13.8 13.8c2.8.7 4.8 3.2 4.4 4.4-1.2.4-3.7-1.6-4.4-4.4z" />
      <path d="M13.8 10.2c.7-2.8 3.2-4.8 4.4-4.4.4 1.2-1.6 3.7-4.4 4.4z" />
      <path d="M10.2 13.8c-.7 2.8-3.2 4.8-4.4 4.4-.4-1.2 1.6-3.7 4.4-4.4z" />
    </svg>
  );
}
