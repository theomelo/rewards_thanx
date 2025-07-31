import { defineConfig } from "vite";
import path from "path";
import ViteRails from "vite-plugin-rails";
import TailwindCSS from "@tailwindcss/vite";

export default defineConfig({
  resolve: {
    alias: {
      "@views": path.resolve(__dirname, "app/views"),
      "@javascript": path.resolve(__dirname, "app/frontend"),
    },
  },
  base: "/vite-dev",
  server: {
    port: 3036,
    hmr: {
      host: "172.22.0.3"
    }
  },
  plugins: [
    ViteRails(),
    TailwindCSS()
  ],
})
