import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Force every package to share a single copy of React
    dedupe: ["react", "react-dom"],
  },
  optimizeDeps: {
    // Pre-bundle these together so they share one React instance
    include: ["react", "react-dom", "react-dom/client", "react-router-dom"],
  },
});
