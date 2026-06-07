import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/eco-grounds-maintenance-demo/",
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2020",
    cssMinify: true,
  },
});
