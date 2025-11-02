import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          50: '#fef3e2',
          100: '#fde4b8',
          200: '#fcd489',
          300: '#fbc45a',
          400: '#fab836',
          500: '#f9ac12',
          600: '#f8a510',
          700: '#f79b0d',
          800: '#f6920a',
          900: '#f58205',
        },
        saffron: {
          500: '#FF9933',
          600: '#FF8800',
        },
      },
    },
  },
  plugins: [],
};
export default config;
