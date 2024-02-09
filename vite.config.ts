import { defineConfig } from "vite";
import * as path from "node:path";
import react from "@vitejs/plugin-react";
export default defineConfig({
  test: {
    globals: true,
    setupFiles: "src/setupTests.ts",
    environment: "jsdom",
  },
  server: {
    port: 3000,
  },
  plugins: [react()],
  resolve: {
    alias: {
      configs: path.resolve(__dirname, "src/configs"),
      components: path.resolve(__dirname, "src/components"),
      contents: path.resolve(__dirname, "src/contents"),
      assets: path.resolve(__dirname, "src/assets"),
      context: path.resolve(__dirname, "./src/context"),
      hooks: path.resolve(__dirname, "src/hooks"),
      interfaces: path.resolve(__dirname, "src/interfaces"),
      modules: path.resolve(__dirname, "src/modules"),
      routes: path.resolve(__dirname, "src/routes"),
      services: path.resolve(__dirname, "src/services"),
      templates: path.resolve(__dirname, "src/templates"),
      utils: path.resolve(__dirname, "src/utils"),
      layout: path.resolve(__dirname, "src/layout"),
      secrets: path.resolve(__dirname, "./secrets.json"),
    },
  },
  setupFiles: "src/setupTests.ts",
  coverage: {
    lines: 60,
    branches: 60,
    functions: 60,
    statements: 60,
  },
});
