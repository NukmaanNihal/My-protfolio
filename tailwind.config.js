/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgPrimary: "#0A0A0B",
        bgSecondary: "#111111",
        bgCard: "#161618",
        accent: "#8B5CF6",
        textPrimary: "#F5F5F5",
        textSecondary: "#A1A1AA",
        borderSaaS: "rgba(255,255,255,0.08)",
      },
      borderRadius: {
        '3xl': '24px',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 2s infinite ease-in-out',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'grid-slide': 'gridSlide 20s linear infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '105%': { opacity: '1', transform: 'translateY(0)' },
        },
        gridSlide: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(40px)' },
        }
      }
    },
  },
  plugins: [],
}
