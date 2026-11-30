import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' }, screens: { '2xl': '1240px' } },
    extend: {
      colors: {
        navy: { DEFAULT: '#12365B', 900: '#0B243E', 800: '#12365B', 700: '#1A4673' },
        brand: { DEFAULT: '#3A7558', 600: '#3A7558', 500: '#4E8A6C', 100: '#E2EFE6', 50: '#F1F7F3' },
        leaf: { 200: '#B9DEC6', 300: '#9BD3B0' },
        ink: { DEFAULT: '#263445', soft: '#4A5869', mute: '#5F6C7B' },
        mist: '#F4F6F8',
        accent: { DEFAULT: '#009B65', dark: '#007A50', soft: '#E3F5EE' },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        display: ['"Manrope Variable"', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,54,91,.06), 0 8px 24px -12px rgba(18,54,91,.18)',
        lift: '0 2px 4px rgba(18,54,91,.06), 0 18px 40px -18px rgba(18,54,91,.35)',
      },
      borderRadius: { xl2: '1.25rem' },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'none' } },
      },
      animation: { 'fade-up': 'fade-up .7s cubic-bezier(.2,.7,.2,1) both' },
    },
  },
  plugins: [],
};
export default config;
