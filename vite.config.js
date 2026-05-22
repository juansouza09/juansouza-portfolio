/* eslint-env node */
import { defineConfig, searchForWorkspaceRoot } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === "serve" ? "/" : "/juansouza-portfolio/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  assetsInclude: ["**/*.PNG", "**/*.png"],
  server: {
    host: "localhost",
    port: 5173,
    strictPort: true,
    fs: {
      allow: [searchForWorkspaceRoot(__dirname), "/Users/juansouza/Downloads"],
    },
  },
}));
