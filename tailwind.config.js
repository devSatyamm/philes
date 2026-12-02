/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./index.source.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        philes: {
          bg: '#f8fafc',
          surface: '#ffffff',
          card: '#ffffff',
          cardHover: '#f1f5f9',
          border: 'rgba(203, 213, 225, 0.85)',
          borderSubtle: 'rgba(226, 232, 240, 0.7)',
          borderHover: 'rgba(148, 163, 184, 0.9)',
          accent: '#2563eb',
          accentHover: '#1d4ed8',
          emerald: '#10b981',
          amber: '#f59e0b',
          rose: '#ef4444',
          textMuted: '#475569',
          textSubtle: '#64748b',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(15, 23, 42, 0.05)',
        'elevated': '0 4px 20px -2px rgba(15, 23, 42, 0.08)',
      }
    },
  },
  plugins: [],
}
