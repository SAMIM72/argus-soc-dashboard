/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#070B12',
        surface: '#0B1220',
        elevated: '#101A2A',
        accent: '#35D5F2',
        iris: '#786BFF',
        success: '#36D399',
        warning: '#F5B942',
        critical: '#FF5263',
        primary: '#F0F5FC',
        secondary: '#8493A8',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        xl: '14px',
        '2xl': '18px',
      },
      boxShadow: {
        panel: '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 18px 40px -24px rgba(0,0,0,0.9)',
        lift: '0 24px 60px -28px rgba(0,0,0,0.95)',
        glow: '0 0 0 1px rgba(53,213,242,0.18), 0 18px 50px -30px rgba(53,213,242,0.55)',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(rgba(132,147,168,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(132,147,168,0.055) 1px, transparent 1px)',
      },
      keyframes: {
        'pulse-dot': {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.35', transform: 'scale(0.85)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}