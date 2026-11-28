import { resolve } from "path";
import { defineConfig } from "vite";

const srcDir = resolve(import.meta.dirname, "src");

export default defineConfig({
  base: "/TechCore/",
  build: {
    rollupOptions: {
      input: {
        index: resolve(srcDir, "index.html"),
        contacto: resolve(srcDir, "contacto.html"),
      },
    },
  },
});
