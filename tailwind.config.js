// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        yellow: "#e7d393",
        "white-100": "#efefef",
      },
      fontFamily: {
        sans: ["Mona Sans", "sans-serif"],
        "modern-negra": ["Modern Negra", "sans-serif"],
        serif: ["DM Serif Text", "serif"],
      },
      maxWidth: {
        '2xs': '16rem', // ✅ support lg:max-w-2xs
      },
      borderRadius: {
        '4xl': '2rem', // ✅ support rounded-4xl
      },
    },
  },
  plugins: [],
};
