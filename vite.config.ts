import { defineConfig } from "vite";
import * as path from "node:path";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";

const HEAVY_ASSET_LIMIT = 768 * 1024;

const getNodeModulePackageName = (id: string) => {
  const normalizedId = id.replace(/\\/g, "/");
  const nodeModulesIndex = normalizedId.lastIndexOf("node_modules/");
  if (nodeModulesIndex === -1) return "";

  const packagePath = normalizedId.slice(nodeModulesIndex + "node_modules/".length);
  const [first, second] = packagePath.split("/");

  return first?.startsWith("@") ? `${first}/${second}` : first;
};

const getNodeModulePath = (id: string) => {
  const normalizedId = id.replace(/\\/g, "/");
  const nodeModulesIndex = normalizedId.lastIndexOf("node_modules/");

  return nodeModulesIndex === -1
    ? ""
    : normalizedId.slice(nodeModulesIndex + "node_modules/".length);
};

const getAntdChunkName = (id: string, packageName: string) => {
  const modulePath = getNodeModulePath(id);

  if (packageName === "@ant-design/icons") return "antd-icons";

  if (
    packageName === "@ant-design/cssinjs" ||
    packageName === "@ant-design/colors" ||
    packageName === "@ant-design/fast-color" ||
    packageName === "@ant-design/react-slick" ||
    packageName === "@ant-design/cssinjs-utils" ||
    modulePath.startsWith("antd/es/_util") ||
    modulePath.startsWith("antd/es/config-provider") ||
    modulePath.startsWith("antd/es/theme") ||
    modulePath.startsWith("antd/es/style")
  ) {
    return "antd-core";
  }

  if (
    packageName === "rc-table" ||
    packageName === "rc-pagination" ||
    modulePath.startsWith("antd/es/table") ||
    modulePath.startsWith("antd/es/pagination")
  ) {
    return "antd-table";
  }

  if (
    packageName === "rc-picker" ||
    modulePath.startsWith("antd/es/date-picker") ||
    modulePath.startsWith("antd/es/time-picker") ||
    modulePath.startsWith("antd/es/calendar")
  ) {
    return "antd-picker";
  }

  if (packageName === "rc-upload" || modulePath.startsWith("antd/es/upload")) {
    return "antd-upload";
  }

  if (packageName === "rc-image" || modulePath.startsWith("antd/es/image")) {
    return "antd-image";
  }

  if (
    packageName === "rc-dialog" ||
    packageName === "rc-drawer" ||
    packageName === "rc-tooltip" ||
    packageName === "rc-trigger" ||
    packageName === "rc-dropdown" ||
    packageName === "rc-menu" ||
    packageName === "rc-overflow" ||
    modulePath.startsWith("antd/es/modal") ||
    modulePath.startsWith("antd/es/drawer") ||
    modulePath.startsWith("antd/es/tooltip") ||
    modulePath.startsWith("antd/es/popover") ||
    modulePath.startsWith("antd/es/dropdown") ||
    modulePath.startsWith("antd/es/popconfirm")
  ) {
    return "antd-overlay";
  }

  if (
    packageName === "rc-select" ||
    packageName === "rc-virtual-list" ||
    modulePath.startsWith("antd/es/select") ||
    modulePath.startsWith("antd/es/list")
  ) {
    return "antd-select";
  }

  if (
    packageName === "rc-input" ||
    packageName === "rc-textarea" ||
    packageName === "rc-input-number" ||
    modulePath.startsWith("antd/es/input") ||
    modulePath.startsWith("antd/es/input-number")
  ) {
    return "antd-input";
  }

  if (packageName === "rc-tabs" || modulePath.startsWith("antd/es/tabs")) {
    return "antd-tabs";
  }

  if (
    packageName === "rc-checkbox" ||
    packageName === "rc-switch" ||
    packageName === "rc-rate" ||
    modulePath.startsWith("antd/es/checkbox") ||
    modulePath.startsWith("antd/es/radio") ||
    modulePath.startsWith("antd/es/switch") ||
    modulePath.startsWith("antd/es/rate") ||
    modulePath.startsWith("antd/es/segmented")
  ) {
    return "antd-controls";
  }

  if (
    modulePath.startsWith("antd/es/form") ||
    modulePath.startsWith("antd/es/button") ||
    modulePath.startsWith("antd/es/card") ||
    modulePath.startsWith("antd/es/tag") ||
    modulePath.startsWith("antd/es/skeleton") ||
    modulePath.startsWith("antd/es/alert") ||
    modulePath.startsWith("antd/es/progress") ||
    modulePath.startsWith("antd/es/timeline") ||
    modulePath.startsWith("antd/es/empty") ||
    modulePath.startsWith("antd/es/float-button") ||
    modulePath.startsWith("antd/es/badge") ||
    modulePath.startsWith("antd/es/space")
  ) {
    return "antd-components";
  }

  if (packageName === "antd") return "antd-core";
};

export default defineConfig({
  server: {
    port: 3000,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 2000,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          const packageName = getNodeModulePackageName(id);
          const antdChunkName = getAntdChunkName(id, packageName);

          if (antdChunkName) {
            return antdChunkName;
          }

          if (packageName === "react" || packageName === "react-dom") {
            return "react";
          }

          if (packageName === "react-router" || packageName === "react-router-dom") {
            return "router";
          }

          if (packageName.startsWith("@sentry/")) {
            return "monitoring";
          }

          if (packageName === "grapesjs") {
            return "editor-grapes-core";
          }

          if (packageName === "grapesjs-mjml") {
            return "editor-grapes-mjml";
          }

          if (packageName === "grapesjs-preset-newsletter") {
            return "editor-grapes-newsletter";
          }

          if (packageName === "exceljs") {
            return "export-excel";
          }

          if (packageName === "html2canvas") {
            return "export-canvas";
          }

          if (packageName === "framer-motion" || packageName === "motion") {
            return "motion";
          }

          if (packageName === "moment" || packageName === "dayjs") {
            return "dates";
          }

          if (
            packageName === "axios" ||
            packageName === "formik" ||
            packageName === "yup" ||
            packageName === "query-string" ||
            packageName === "dot-object"
          ) {
            return "utilities";
          }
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
