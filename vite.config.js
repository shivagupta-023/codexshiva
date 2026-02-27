import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        // Body text ke liye clean look
        sans: ['Inter', 'sans-serif'], 
        // Headings ke liye bold modern look
        heading: ['Outfit', 'sans-serif'], 
        // Code snippets ke liye
        mono: ['Fira Code', 'monospace'], 
      },
    },
  },
  plugins: [react(),tailwindcss()],
})
