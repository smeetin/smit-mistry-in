// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  experimental: {
    fonts: [
      {
        provider: fontProviders.google(),
        name: "Google Sans Flex",
        cssVariable: "--font-google-sans-flex",
        weights: [400, 500],
        subsets: ["latin"],
        display: "swap",
        styles: ["normal"],
      },
      {
        provider: fontProviders.google(),
        name: "Google Sans Code",
        cssVariable: "--font-google-sans-code",
        weights: [400, 500],
        subsets: ["latin"],
        display: "swap",
        styles: ["normal"],
      },
    ],
  },
});
