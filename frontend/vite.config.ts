import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt",
      includeAssets: ["favicon.ico", "apple-touc-icon.png", "masked-icon.svg"],
      workbox: {
        maximumFileSizeToCacheInBytes: 5000000,
      },
      manifest: {
        name: "Martzync",
        short_name: "martzync-app",
        description:
          "Martzync is an eCommerce platform that provides businesses with the tools to set up an online storefront",
        icons: [
          {
            src: "/images/logo_192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/images/logo_512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
        theme_color: "#171717",
      },
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"), // This sets "@" as an alias for the "src" folder
    },
  },
});
