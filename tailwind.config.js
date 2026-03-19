/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Cores de Identidade - Deep Ocean & Slate
        'brand': {
          'primary': '#0f172a',      // Navy Profundo
          'secondary': '#64748b',    // Slate 500
          'action': '#0ea5e9',       // Sky 500 (Ação/CTA)
          'accent': '#f8fafc',       // Ghost White (Hover)
        },
        // Estados
        'state': {
          'success': '#10b981',
          'warning': '#f59e0b',
          'error': '#ef4444',
          'info': '#0ea5e9',
        },
        // Superfícies
        'surface': {
          'bg': '#fcfcfd',
          'white': '#ffffff',
          'hover': '#f8fafc',
          'border': '#f1f5f9',
        },
        // Texto customizado
        'text': {
          'primary': '#0f172a',    // Mesmo que brand-primary
          'secondary': '#64748b',  // Mesmo que brand-secondary
          'muted': '#94a3b8',      // Gático
        },
      },
      fontFamily: {
        'sans': ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'premium': '0 1px 3px 0 rgb(0 0 0 / 0.02), 0 1px 2px -1px rgb(0 0 0 / 0.03)',
        'card': '0 10px 15px -3px rgb(0 0 0 / 0.01), 0 4px 6px -4px rgb(0 0 0 / 0.02)',
        'lift': '0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.02)',
      },
      borderRadius: {
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'safe': 'max(1rem, env(safe-area-inset-left))',
      },
      animation: {
        // BLOCO 6: Animações customizadas para melhor UX
        'fadeIn': 'fadeIn 0.3s ease-out forwards',
        'fadeOut': 'fadeOut 0.3s ease-in forwards',
        'slideInUp': 'slideInUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slideInDown': 'slideInDown 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slideInLeft': 'slideInLeft 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slideInRight': 'slideInRight 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'scaleIn': 'scaleIn 0.3s ease-out forwards',
        'bounceIn': 'bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'shake': 'shake 0.4s ease-in-out',
        'spin-fast': 'spin 0.6s linear infinite',
        'spin-slow': 'spin 1.2s linear infinite',
        'pulseScale': 'pulseScale 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          'from': { 'opacity': '0' },
          'to': { 'opacity': '1' },
        },
        fadeOut: {
          'from': { 'opacity': '1' },
          'to': { 'opacity': '0' },
        },
        slideInUp: {
          'from': { 'opacity': '0', 'transform': 'translateY(10px)' },
          'to': { 'opacity': '1', 'transform': 'translateY(0)' },
        },
        slideInDown: {
          'from': { 'opacity': '0', 'transform': 'translateY(-10px)' },
          'to': { 'opacity': '1', 'transform': 'translateY(0)' },
        },
        slideInLeft: {
          'from': { 'opacity': '0', 'transform': 'translateX(-10px)' },
          'to': { 'opacity': '1', 'transform': 'translateX(0)' },
        },
        slideInRight: {
          'from': { 'opacity': '0', 'transform': 'translateX(10px)' },
          'to': { 'opacity': '1', 'transform': 'translateX(0)' },
        },
        scaleIn: {
          'from': { 'opacity': '0', 'transform': 'scale(0.95)' },
          'to': { 'opacity': '1', 'transform': 'scale(1)' },
        },
        bounceIn: {
          '0%': { 'opacity': '0', 'transform': 'scale(0.3)' },
          '50%': { 'opacity': '1' },
          '70%': { 'transform': 'scale(1.05)' },
          '100%': { 'transform': 'scale(1)' },
        },
        shake: {
          '0%, 100%': { 'transform': 'translateX(0)' },
          '25%': { 'transform': 'translateX(-2px)' },
          '75%': { 'transform': 'translateX(2px)' },
        },
        pulseScale: {
          '0%, 100%': { 'opacity': '1', 'transform': 'scale(1)' },
          '50%': { 'opacity': '0.7', 'transform': 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}
