/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0f0f0f',
        'dark-surface': '#151515',
        'dark-card': '#1a1a1a',
        'dark-border': '#2a2a2a',
        'dark-border-light': '#383838',
        'accent-cyan': '#00bdf1',
        'accent-green': '#44c92c',
        'accent-red': '#fe2026',
        'text-primary': '#f2f2f2',
        'text-secondary': '#a1a1a1',
        'text-muted': '#6b7280',
      },
      fontFamily: {
        'big-shoulders': ['"Big Shoulders Display"', 'sans-serif'],
        'host-grotesk': ['"Host Grotesk"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        caveat: ['Caveat', 'cursive'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'pulse-subtle': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
