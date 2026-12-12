/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF7F8',
        blush: '#FDF2F5',
        'blush-border': '#EAD6DC',
        'rose-dusty': '#BE4B6E',
        'rose-soft': '#D97793',
        charcoal: '#1E1A1B',
        'charcoal-body': '#2A2426',
        'meta-grey': '#6E6467',
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        editorial: '0 8px 30px -12px rgba(190, 75, 110, 0.10)',
      },
    },
  },
  plugins: [],
};
