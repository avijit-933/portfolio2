/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '420px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary: '#00E5FF',
        secondary: '#7B61FF',
        accent: '#00FFB3',
        bg: '#050816',
        'bg-light': '#F5F7FF',
        glass: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-glow': 'radial-gradient(circle at 50% 0%, rgba(0,229,255,0.15), transparent 60%)',
        'aurora': 'linear-gradient(120deg, #00E5FF 0%, #7B61FF 50%, #00FFB3 100%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(0,229,255,0.25)',
        'glow-purple': '0 0 40px rgba(123,97,255,0.25)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
    },
  },
  plugins: [],
}
