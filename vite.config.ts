// Static single-page deployment for GitHub Pages; preserve the original Lovable app.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: false,
  tanstackStart: {
    server: { entry: "server" },
    spa: {
      enabled: true,
      prerender: {
        outputPath: "/index.html",
        crawlLinks: false,
      },
    },
  },
  vite: {
    base: "/hope-and-khair/",
  },
});
