import { defineConfig, type Plugin } from "vite";
import fs from "node:fs";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

const FIGMA_ASSET_PREFIX = "figma:asset/";
const FIGMA_VIRTUAL_PREFIX = "\0figma-asset:";
const FIGMA_ASSETS_DIR = path.resolve(__dirname, "./src/assets");
const TRANSPARENT_PNG_DATA_URI =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9WgW5JgAAAAASUVORK5CYII=";

const figmaAssetFallbackPlugin = {
  name: "figma-asset-resolver",
  enforce: "pre",
  resolveId(source) {
    if (!source.startsWith(FIGMA_ASSET_PREFIX)) {
      return null;
    }

    const assetName = source.slice(FIGMA_ASSET_PREFIX.length);
    const localAssetPath = path.join(FIGMA_ASSETS_DIR, assetName);

    if (fs.existsSync(localAssetPath)) {
      return localAssetPath;
    }

    return `${FIGMA_VIRTUAL_PREFIX}${assetName}`;
  },
  load(id) {
    if (!id.startsWith(FIGMA_VIRTUAL_PREFIX)) {
      return null;
    }

    return `export default ${JSON.stringify(TRANSPARENT_PNG_DATA_URI)};`;
  },
} satisfies Plugin;

export default defineConfig({
  plugins: [
    figmaAssetFallbackPlugin,
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      "@": path.resolve(__dirname, "./src"),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ["**/*.svg", "**/*.csv"],
});
