import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import manifestSRI from "vite-plugin-manifest-sri";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), manifestSRI()],
  base: "/",
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  css: {
    devSourcemap: true,
    preprocessorOptions: {
      scss: {
        additionalData: '@import "@/assets/style/system/_preset.scss";',
      },
    },
  },
  build: {
    target: "esnext",
    manifest: true,
    chunkSizeWarningLimit: 1600,
    // rollupOptions: {
    //   output: {
    //     entryFileNames: "assets/[name].js",
    //     chunkFileNames: "assets/[name].js",
    //     assetFileNames: "assets/[name].[ext]",
    //   },
    // },
  },
  // configureWebpack: (config) => {
  //   config.module.rules.push({
  //     test: /\.webp$/i,
  //     use: ["file-loader"],
  //   });
  // },
});
