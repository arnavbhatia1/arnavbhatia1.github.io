import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://arnavbhatia1.github.io",
  trailingSlash: "always",
  build: { inlineStylesheets: "always" }, // no render-blocking CSS request
  vite: { plugins: [tailwindcss()] },
});
