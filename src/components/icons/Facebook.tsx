import type { IconProps } from '../../types';

export function Facebook({ className = '', size = 20 }: IconProps) {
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
      <path d="M14.5 4H12a4 4 0 0 0-4 4v3H5.5v3.5H8V21h3.8v-6.5h2.7l.6-3.5h-3.3V8.2c0-.6.5-1.1 1.1-1.1h1.6V4z" />
    </svg>
  );
}
