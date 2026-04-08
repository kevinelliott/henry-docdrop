import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1e3a5f',
          50: '#f0f4f9',
          100: '#dce6f0',
          200: '#b8cde0',
          500: '#1e3a5f',
          600: '#192f4d',
          700: '#14253b',
          900: '#0e1929',
        },
        emerald: {
          DEFAULT: '#059669',
          500: '#059669',
          600: '#047857',
          700: '#065f46',
        },
      },
    },
  },
  plugins: [],
}

export default config
