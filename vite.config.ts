// Preserve the Lovable/TanStack project while exporting a static SPA for GitHub Pages.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    base: "/hope-and-khair/",
  },
  tanstackStart: {
    server: { entry: "server" },
    spa: {
      enabled: true,
    },
  },
  nitro: {
    preset: "github-pages",
  },
});
