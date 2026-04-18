/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFF8F0",    // Cream Blush (Page BG)
        "accent-1": "#FF5722", // Blaze (Primary CTA)
        "accent-2": "#9B59B6", // Amethyst (AI Features)
        "accent-3": "#00BFA5", // Spearmint (Clear Zone)
        neutral: "#FFF0E0",   // Peach Linen (Section BG)
        "text-main": "#1A0800", // Heading
        "text-muted": "#5C3020", // Body
        "text-on-dark": "#FFD4AA", // For Navbar
        gold: "#F4A015",       // Amber Fire
        espresso: "#3B1A0A",   // Navbar only
        "warm-sand": "#FAE8D4", // Card BG alt
        "pure-white": "#FFFFFF", // Raised card surface
        crimson: "#E8334A",    // Critical Alert
        border: {
          default: "#E0C8A8",
          active: "#FF5722",
          ai: "#9B59B6",
          placeholder: "#C08060"
        },
        card: {
          ai: "#F3ECF8",
          mint: "#E6F9F6",
          amber: "#FEF5E7",
          alert: "#FDE8EB"
        }
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
