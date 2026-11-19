import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { "/api": process.env.BACKEND_URL || "http://localhost:4000" }, // attempt process.env.backendurl first if doesnt wrok go back to localhost
    
    // proxy: { "/api": "http://localhost:4000" },
    allowedHosts: ["chatbot.tina"],
  },
});
