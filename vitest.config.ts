import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { globals: true, include: ["services/tests/**/*.test.ts"] },
});
