import { defineConfig } from "vite";
import * as path from "node:path";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";

const HEAVY_ASSET_LIMIT = 768 * 1024;

export default defineConfig({
  server: {
    port: 3000,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 2000,
    reportCompressedSize: false,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      workbox: {
        maximumFileSizeToCacheInBytes: HEAVY_ASSET_LIMIT,
        globPatterns: ["**/*.{html,css,png,svg,jpg,jpeg,webp,webmanifest,ico}"],
        globIgnores: ["**/assets/editor-grapes-*.css"],
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        navigateFallback: null as unknown as string,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkOnly",
          },
          {
            urlPattern: ({ request, sameOrigin }) =>
              sameOrigin &&
              (request.destination === "script" ||
                request.destination === "style" ||
                request.destination === "image" ||
                request.destination === "font"),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "hyre-static-assets",
              expiration: {
                maxEntries: 80,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      manifest: {
        id: "/",
        name: "Hyre – Send Love, Not Just Packages",
        short_name: "Hyre",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#ffffff",
        icons: [
          {
            src: "/favicon/android-chrome-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/favicon/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      configs: path.resolve(__dirname, "src/configs"),
      components: path.resolve(__dirname, "src/components"),
      constant: path.resolve(__dirname, "src/constants"),
      assets: path.resolve(__dirname, "src/assets"),
      context: path.resolve(__dirname, "./src/context"),
      hooks: path.resolve(__dirname, "src/hooks"),
      interfaces: path.resolve(__dirname, "src/interfaces"),
      modules: path.resolve(__dirname, "src/modules"),
      routes: path.resolve(__dirname, "src/routes"),
      services: path.resolve(__dirname, "src/services"),
      templates: path.resolve(__dirname, "src/templates"),
      utils: path.resolve(__dirname, "src/utils"),
      secrets: path.resolve(__dirname, "./secrets.json"),
    },
  },
});
