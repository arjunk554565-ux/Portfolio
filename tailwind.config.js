/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0A0A12',
        charcoal: '#12121E',
        ink: '#0E0E19',
        violet: {
          DEFAULT: '#7C3AED',
          soft: '#9B6BFF',
          deep: '#4C1D95',
        },
        lime: {
          DEFAULT: '#C6FF3E',
          soft: '#D7FF7A',
        },
        muted: '#A1A1AA',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1320px',
      },
      boxShadow: {
        'violet-glow': '0 24px 80px -28px rgba(124, 58, 237, 0.65)',
        'violet-soft': '0 0 60px -12px rgba(124, 58, 237, 0.5)',
        'lime-glow': '0 0 32px -6px rgba(198, 255, 62, 0.55)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
