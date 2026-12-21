/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#05070a',
        marble: {
          DEFAULT: '#0b0e12',
          elevated: '#131820',
          panel: '#0e1319',
        },
        latveria: {
          deep: '#146848',
          DEFAULT: '#1f9d6d',
          bright: '#38d399',
        },
        gold: {
          muted: '#9b7d42',
          DEFAULT: '#c9a45c',
          bright: '#e6c887',
        },
        ivory: {
          DEFAULT: '#f3ede0',
          muted: '#b4a992',
        },
        siege: {
          DEFAULT: '#c24943',
          bright: '#e06b5c',
        },
      },
      fontFamily: {
        display: ['Cinzel', '"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      boxShadow: {
        atlas: '0 24px 64px -16px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(230, 200, 135, 0.14)',
        emerald: '0 0 28px -6px rgba(56, 211, 153, 0.35)',
        gold: '0 0 32px -8px rgba(201, 164, 92, 0.35)',
      },
      keyframes: {
        'atlas-fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'atlas-slide-right': {
          '0%': { opacity: '0', transform: 'translateX(28px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'filigree-sheen': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'slow-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'atlas-fade-in': 'atlas-fade-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'atlas-slide-right': 'atlas-slide-right 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'filigree-sheen': 'filigree-sheen 7s linear infinite',
        'slow-spin': 'slow-spin 64s linear infinite',
      },
    },
  },
  plugins: [],
};
