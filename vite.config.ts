import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import fs from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";

// ✅ Handle __dirname equivalent for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ✅ Define all plugins
const plugins = [
  react(),
  tailwindcss(),
  jsxLocPlugin(),
  vitePluginManusRuntime(),
];

// ✅ Export Vite configuration
export default defineConfig({
  plugins,

  resolve: {
    alias: {
      "@": resolve(__dirname, "client", "src"),
      "@shared": resolve(__dirname, "shared"),
      "@assets": resolve(__dirname, "attached_assets"),
    },
  },

  envDir: resolve(__dirname),

  root: resolve(__dirname, "client"),

  build: {
    outDir: resolve(__dirname, "dist/public"), // matches vercel.json
    emptyOutDir: true,
  },

  server: {
    port: 3000,
    strictPort: false, // automatically finds next port if 3000 is busy
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1",
      "*"
    ],
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
