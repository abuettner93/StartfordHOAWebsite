/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: '#F5F1E8',
        parchment: '#EDE6D3',
        ink: '#1F2419',
        moss: {
          DEFAULT: '#6B7F5C',
          deep: '#4A5A3F',
          dark: '#1A1F1A',
        },
        terracotta: {
          DEFAULT: '#B8624A',
          muted: '#8E4A37',
        },
        warmgray: {
          50: '#F2EFE6',
          100: '#E5E1D4',
          300: '#B8B3A2',
          500: '#807B6B',
          700: '#4B4838',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
};
