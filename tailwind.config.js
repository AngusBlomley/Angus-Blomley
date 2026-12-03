/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'theme-bg-light': '#ffffff',
        'theme-bg-dark': '#212121',
        'theme-text-light': '#121212',
        'theme-text-dark': '#ffffff',
        vocabo: {
          primary: "#3b82f6", // blue-500
          secondary: "#9333ea", // purple-600
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "vocabo-gradient": "linear-gradient(to right, #3b82f6, #9333ea)",
      },
      height: {
        'auto': 'auto',
      },
      keyframes: {
        // The Vocabo site's hero icon: a slow bob, with sparkles that turn.
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        sparkle: {
          "0%": { transform: "scale(1) rotate(0deg)" },
          "50%": { transform: "scale(1.2) rotate(180deg)" },
          "100%": { transform: "scale(1) rotate(360deg)" },
        },
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        sparkle: "sparkle 4s ease-in-out infinite",
      },
      fontFamily: {
        hiraKakuPro: ['HiraKakuPro', 'sans-serif'],
        hiraKakuStd: ['HiraKakuStd', 'sans-serif'],
        karla: ['Karla', 'sans-serif'],
        rubik: ['Rubik', 'sans-serif'],
        unispace: ['Unispace', 'sans-serif'],
        ibmPlexMono: ['IBM Plex Mono', 'monospace']
      },
    },
  },
  darkMode: 'class',
  variants: {
    extend: {},
  },
  plugins: [],
};
