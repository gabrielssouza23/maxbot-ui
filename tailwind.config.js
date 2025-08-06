// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // Include src directory
    "./app/**/*.{js,ts,jsx,tsx}", // App Router
    "./pages/**/*.{js,ts,jsx,tsx}", // Pages Router (se estiver usando)
    "./components/**/*.{js,ts,jsx,tsx}", // Componentes
  ],
  theme: {
    extend: {
      colors: {
        maxbotBlue: "#0b1479",
      },
    },
  },
  plugins: [],
};
