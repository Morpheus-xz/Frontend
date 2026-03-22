/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-container-highest": "#e0e3e6",
        "inverse-primary": "#b8c4ff",
        "primary-container": "#1e40af",
        "surface-variant": "#e0e3e6",
        "on-tertiary-fixed": "#380d00",
        "surface-container-lowest": "#ffffff",
        "surface-container": "#eceef1",
        "on-secondary-fixed": "#001a42",
        "tertiary-container": "#872d00",
        "on-surface": "#191c1e",
        "on-tertiary": "#ffffff",
        "on-surface-variant": "#444653",
        "background": "#f7f9fc",
        "tertiary": "#611e00",
        "inverse-surface": "#2d3133",
        "error-container": "#ffdad6",
        "secondary": "#0058be",
        "primary": "#00288e",
        "on-primary-container": "#a8b8ff",
        "surface-tint": "#3755c3",
        "secondary-fixed-dim": "#adc6ff",
        "tertiary-fixed-dim": "#ffb59a",
        "on-secondary-container": "#fefcff",
        "on-error-container": "#93000a",
        "on-primary-fixed": "#001453",
        "on-primary": "#ffffff",
        "on-tertiary-container": "#ffa583",
        "error": "#ba1a1a",
        "on-secondary": "#ffffff",
        "on-primary-fixed-variant": "#173bab",
        "surface-container-high": "#e6e8eb",
        "surface-dim": "#d8dadd",
        "on-error": "#ffffff",
        "surface-bright": "#f7f9fc",
        "outline-variant": "#c4c5d5",
        "outline": "#757684",
        "surface-container-low": "#f2f4f7",
        "secondary-fixed": "#d8e2ff",
        "surface": "#f7f9fc",
        "primary-fixed": "#dde1ff",
        "tertiary-fixed": "#ffdbce",
        "on-secondary-fixed-variant": "#004395",
        "on-tertiary-fixed-variant": "#802a00",
        "secondary-container": "#2170e4",
        "primary-fixed-dim": "#b8c4ff",
        "on-background": "#191c1e",
        "inverse-on-surface": "#eff1f4"
      },
      fontFamily: {
        "headline": ["Manrope", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem", 
        "lg": "0.5rem", 
        "xl": "0.75rem", 
        "full": "9999px"
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
}
