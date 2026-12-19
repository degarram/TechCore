import { resolve } from "path";
import { defineConfig } from "vite";

const srcDir = resolve(import.meta.dirname, "src");

export default defineConfig({
  root: srcDir,
  base: "/TechCore/",
  build: {
    outDir: resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(srcDir, "index.html"),
        contacto: resolve(srcDir, "contacto.html"),
      },
    },
  },
});
