import { defineConfig } from "vitest/config";

export default defineConfig({
  server: {
    watch: {
      ignored: ["**/.next/**", "**/.turbo/**", "**/dist/**", "**/coverage/**"],
    },
  },
  test: {
    forceRerunTriggers: ["**/*"],
    testTimeout: 1000 * 60 * 1,
    hookTimeout: 1000 * 60 * 1,
  },
});
