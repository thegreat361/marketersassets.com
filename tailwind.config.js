/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.04em', fontWeight: '700' }],
        'display-xl':  ['3.75rem', { lineHeight: '1.02', letterSpacing: '-0.04em', fontWeight: '700' }],
        'display-lg':  ['3rem', { lineHeight: '1.04', letterSpacing: '-0.035em', fontWeight: '700' }],
        'display-md':  ['2.25rem', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-sm':  ['1.875rem', { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '700' }],
      },
      spacing: {
        '4.5': '1.125rem',
        '18': '4.5rem',
        '22': '5.5rem',
      },
      colors: {
        brand: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        slate: {
          850: '#0f172a',
          900: '#0b1120',
          950: '#07090f',
        },
        teal: {
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        },
        emerald: {
          400: '#34d399',
          500: '#10b981',
        },
        rose: {
          400: '#fb7185',
          500: '#f43f5e',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          DEFAULT: '#B8860B',
        },
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter:  '-0.03em',
        tight:    '-0.02em',
        normal:   '0',
        wide:     '0.04em',
        wider:    '0.08em',
        widest:   '0.15em',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        pulse:            'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee:          'marquee 40s linear infinite',
        'marquee-reverse':'marqueeReverse 40s linear infinite',
        'fade-up':        'fadeUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'fade-in':        'fadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        shimmer:          'shimmer 2.5s linear infinite',
        'orb-float':      'orbFloat 18s ease-in-out infinite',
        'orb-float-slow': 'orbFloat 26s ease-in-out infinite reverse',
        'glow-pulse':     'glowPulse 3s ease-in-out infinite',
        'border-pulse':   'borderPulse 4s ease-in-out infinite',
        'slide-right':    'slideRight 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        orbFloat: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%':      { transform: 'translate(30px, -20px) scale(1.04)' },
          '66%':      { transform: 'translate(-20px, 15px) scale(0.97)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(184,134,11,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(184,134,11,0.55), 0 0 80px rgba(184,134,11,0.15)' },
        },
        borderPulse: {
          '0%, 100%': { boxShadow: '0 0 0 1px rgba(184,134,11,0.2), 0 40px 80px rgba(0,0,0,0.8)' },
          '50%':      { boxShadow: '0 0 0 1px rgba(184,134,11,0.45), 0 40px 80px rgba(0,0,0,0.8), 0 0 48px rgba(184,134,11,0.05)' },
        },
        slideRight: {
          '0%':   { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      backgroundImage: {
        'dot-grid':          'radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)',
        'spotlight-gold':    'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(245,158,11,0.18) 0%, transparent 65%)',
        'spotlight-teal':    'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(20,184,166,0.12) 0%, transparent 70%)',
        'gradient-card':     'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
        'gradient-gold-dim': 'linear-gradient(135deg, rgba(184,134,11,0.08) 0%, rgba(0,0,0,0) 60%)',
      },
      backgroundSize: {
        'dot-40': '40px 40px',
      },
      boxShadow: {
        'card':      '0 1px 0 rgba(255,255,255,0.04) inset, 0 16px 48px rgba(0,0,0,0.4)',
        'card-hover':'0 1px 0 rgba(255,255,255,0.06) inset, 0 24px 64px rgba(0,0,0,0.5)',
        'frame':     '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.07)',
        'glow-gold': '0 0 30px rgba(245,158,11,0.25)',
        'glow-teal': '0 0 30px rgba(20,184,166,0.2)',
        'glow-btn':  '0 0 20px rgba(184,134,11,0.3)',
        'glow-btn-active': '0 0 60px rgba(184,134,11,0.7), 0 8px 24px rgba(0,0,0,0.4)',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring':  'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'smooth':  'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
        '400': '400ms',
        '600': '600ms',
      },
    },
  },
  plugins: [],
};
