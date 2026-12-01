/** @type {import('tailwindcss').Config} */
// Cobo Butchers — every colour is taken from something in the shop or the logo.
module.exports = {
  content: ["./index.html", "./thanks.html", "./404.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        // ink: the logo's black (#030303), warmed slightly toward the kraft paper so it never reads as pure black
        ink: { DEFAULT: "#1f1915", soft: "#4d433c", faint: "#8a7f76" },
        // surface: the white walls and counter fronts of the shop on Port Soif Road, with a faint warm tint
        surface: { DEFAULT: "#f5f3ef", paper: "#fcfbf8", line: "#e3ddd4" },
        // action: the red of the "Xmas orders" banner and the beef in the counter, deepened so white text passes AA.
        // Reserved for things you can click: Call, Order, links.
        action: { DEFAULT: "#a3221c", hover: "#861b16", soft: "#f6dfdc" },
        // support: the bottle green of the Cobo Butchers sign panel on the shop's Christmas poster
        support: { DEFAULT: "#1d4a36", deep: "#163a2a", soft: "#dbe6df" },
        // highlight: the kraft paper meat is wrapped in (on the counter top) and the banner browns (#c7aa86 / #886748).
        // Used for string, parcels, diagram fills and the motif — never for text on light grounds.
        highlight: { DEFAULT: "#c9a57a", light: "#ecdfcb", dark: "#886748" },
      },
      fontFamily: {
        // Hepta Slab: a heavy signwriter's slab for a shop that has been on the same road since 1996
        display: ['"Hepta Slab Variable"', "Rockwell", "Georgia", "serif"],
        // Albert Sans: a plain humanist sans that sits close to the logo's lettering
        sans: ['"Albert Sans Variable"', "system-ui", "sans-serif"],
        // Gochi Hand: the chalk-marker writing on the black tags in the counter
        tag: ['"Gochi Hand"', "cursive"],
      },
      maxWidth: { page: "84rem" },
      transitionTimingFunction: { out: "cubic-bezier(.2,.7,.2,1)", swing: "cubic-bezier(.34,1.3,.64,1)" },
    },
  },
  plugins: [],
};
