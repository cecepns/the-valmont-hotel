/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        valmont: {
          burgundy: "#7A1F2B",
          "burgundy-dark": "#5A141E",
          "burgundy-light": "#9E3342",
          gold: "#C5A059",
          "gold-light": "#DFC080",
          cream: "#FAF8F5",
          sand: "#F2EDE4",
          charcoal: "#1A1818",
          slate: "#5A5555",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 50px -15px rgba(26, 24, 24, 0.14)",
        "luxury-lg": "0 30px 70px -20px rgba(26, 24, 24, 0.25)",
      },
    },
  },
  plugins: [],
};
