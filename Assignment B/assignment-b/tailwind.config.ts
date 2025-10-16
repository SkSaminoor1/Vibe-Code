import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        vibe: {
          calm: '#93c5fd',
          happy: '#fbbf24',
          energetic: '#34d399',
          moody: '#a78bfa',
          dark: '#1f2937'
        }
      }
    }
  },
  plugins: []
};

export default config;
