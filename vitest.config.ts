import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "node",
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      exclude: ["node_modules", ".next", "tests/", "scripts/"]
    }
  },
  resolve: {
    alias: [
      { find: "server-only", replacement: path.resolve(__dirname, "tests/server-only.ts") },
      { find: "@", replacement: path.resolve(__dirname, ".") },
    ],
  },
});
