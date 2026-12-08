/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file configures the Vite development server for the online store.
 * It receives plugin settings and local API requests while the developer runs Vite.
 * It enables React and Tailwind CSS support for the frontend.
 * It forwards requests beginning with /api to the Express server on port 3001.
 * It exports the Vite configuration used to run and build the application.
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Forward frontend API requests to the local Express backend.
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:3001",
        changeOrigin: true,
      },
    },
  },
});
