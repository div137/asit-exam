export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Premium theme colors
        'royal-blue': '#1a3c8f',
        'electric-purple': '#8b5cf6',
        'neon-teal': '#14b8a6',
        'charcoal': '#1e293b',
        'navy': {
          700: '#1e293b',
          800: '#0f172a',
          900: '#020617',
        },
        'light': {
          100: '#f8fafc',
        },
      },
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.08)',
      },
      fontFamily: {
        'plus-jakarta': ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
