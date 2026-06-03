/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./sections/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "var(--cream)",
        "cream-deep": "var(--cream-deep)",
        pink: "var(--pink)",
        "pink-deep": "var(--pink-deep)",
        sage: "var(--sage)",
        "sage-deep": "var(--sage-deep)",
        sunflower: "var(--sunflower)",
        cocoa: "var(--cocoa)",
        "cocoa-muted": "var(--cocoa-muted)",
        linen: "var(--linen)",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Playfair Display", "serif"],
        body: ["var(--font-body)", "Poppins", "sans-serif"],
        hand: ["var(--font-hand)", "Caveat", "cursive"],
      },
    },
  },
  plugins: [],
};
