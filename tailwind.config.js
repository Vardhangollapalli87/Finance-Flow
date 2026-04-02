/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        // Primary accent — violet/indigo
        accent: {
          50:  '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        // Surface palette — slate-tinted
        surface: {
          50:  '#f8f9fc',
          100: '#f1f2f7',
          200: '#e4e6ef',
          700: '#1a1b2e',
          800: '#11121f',
          900: '#0c0d1a',
          950: '#07080f',
        },
      },
      boxShadow: {
        // Elevation system
        'xs':         '0 1px 2px 0 rgb(0 0 0 / 0.04)',
        'card':       '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-md':    '0 4px 16px -2px rgb(0 0 0 / 0.08), 0 2px 6px -2px rgb(0 0 0 / 0.04)',
        'card-lg':    '0 12px 32px -4px rgb(0 0 0 / 0.14), 0 4px 12px -4px rgb(0 0 0 / 0.06)',
        'card-xl':    '0 24px 48px -8px rgb(0 0 0 / 0.22)',
        // Color-tinted glows
        'glow-violet':'0 0 32px -4px rgb(139 92 246 / 0.35)',
        'glow-indigo': '0 0 32px -4px rgb(99 102 241 / 0.30)',
        'glow-emerald':'0 0 24px -4px rgb(16 185 129 / 0.28)',
        'glow-rose':   '0 0 24px -4px rgb(244 63 94 / 0.28)',
        'glow-blue':   '0 0 24px -4px rgb(59 130 246 / 0.28)',
        // Inner shadow
        'inner-soft':  'inset 0 1px 3px 0 rgb(0 0 0 / 0.08)',
      },
      backgroundImage: {
        // Gradient accents
        'gradient-brand':   'linear-gradient(135deg, #7c3aed 0%, #4f46e5 50%, #2563eb 100%)',
        'gradient-emerald': 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
        'gradient-rose':    'linear-gradient(135deg, #e11d48 0%, #dc2626 100%)',
        // Glass texture
        'glass-light': 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.3) 100%)',
        'glass-dark':  'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
        // Mesh / noise
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'shimmer':       'shimmer 2.2s linear infinite',
        'float':         'float 6s ease-in-out infinite',
        'glow-pulse':    'glowPulse 3s ease-in-out infinite',
        'fade-up':       'fadeUp 0.4s cubic-bezier(0.21,1.02,0.73,1) both',
        'scale-in':      'scaleIn 0.35s cubic-bezier(0.21,1.02,0.73,1) both',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-600px 0' },
          '100%': { backgroundPosition: '600px 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: 0.4 },
          '50%':      { opacity: 0.8 },
        },
        fadeUp: {
          '0%':   { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%':   { opacity: 0, transform: 'scale(0.92)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.21, 1.02, 0.73, 1)',
        'in-expo': 'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
    },
  },
  plugins: [],
}
