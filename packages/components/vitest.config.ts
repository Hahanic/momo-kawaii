import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import vueJxs from "@vitejs/plugin-vue-jsx";

export default defineConfig({
  plugins: [vue(), vueJxs()],
  test: {
    globals: true,
    environment: "jsdom",
  },
});
