import { defineConfig } from "vite";
import * as path from "node:path";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  server: {
    port: 3000,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router", "react-router-dom"],
          antd: ["antd", "@ant-design/icons"],
          motion: ["framer-motion", "motion"],
          documents: ["exceljs", "html2canvas"],
          dates: ["dayjs", "moment"],
          monitoring: ["@sentry/react"],
          utilities: ["axios", "formik", "yup", "query-string", "dot-object"],
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      workbox: {
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkOnly",
          },
        ],
      },
      manifest: {
        name: "Hyre – Send Love, Not Just Packages",
        short_name: "Hyre",
        start_url: "/",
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
