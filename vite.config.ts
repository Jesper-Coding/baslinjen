import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ command }) => {
  const base = process.env.VITE_BASE ?? (command === "serve" ? "/" : "/baslinjen/");
  return {
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "icons/*.png"],
      manifest: {
        id: base,
        name: "Baslinjen",
        short_name: "Baslinjen",
        description:
          "Korta lektioner i SQL, programmering, redovisning och reskontra. Fungerar offline på iPhone och dator.",
        lang: "sv",
        dir: "ltr",
        start_url: base,
        scope: base,
        display: "standalone",
        background_color: "#f3efe4",
        theme_color: "#0e6b52",
        icons: [
          {
            src: "icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        cacheId: "baslinjen-v5",
        globPatterns: ["**/*.{js,css,html,svg,png,wasm,woff2,webmanifest,ico}"],
        globIgnores: ["**/node_modules/**/*", "**/videos/**", "**/*.{mp4,webm,mov,m4v}"],
        navigateFallback: "index.html",
        navigateFallbackDenylist: [/\/videos\//, /\.(mp4|webm|mov|m4v)$/],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
};
});
