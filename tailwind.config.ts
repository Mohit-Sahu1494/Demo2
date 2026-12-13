import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f4ece4',
        card: '#faf5ef',
        blush: '#eadccd',
        tan: '#e1cfb8',
        forest: '#1d3a2f',
        gold: '#c4a06a',
        ink: '#2b2b26',
        muted: '#7a7366',
        line: '#e4d8c8',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 14px 36px -14px rgba(29, 58, 47, 0.12)',
        polaroid: '0 16px 32px -12px rgba(43, 43, 38, 0.16)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at 14% 20%, rgba(196, 160, 106, 0.24) 0%, transparent 46%), radial-gradient(circle at 82% 24%, rgba(225, 207, 184, 0.72) 0%, transparent 52%), radial-gradient(circle at 52% 88%, rgba(234, 220, 205, 0.92) 0%, transparent 58%), linear-gradient(135deg, #f4ece4 0%, #eadccd 55%, #e1cfb8 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
