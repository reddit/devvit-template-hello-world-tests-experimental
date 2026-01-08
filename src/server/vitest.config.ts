import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    reporters: ["dot"],
    coverage: {
      enabled: true,
      provider: "v8",
      reporter: ["text-summary", "html"],
    },
    projects: [
      {
        test: {
          name: "server",
          include: ["**/*.test.ts"],
          environment: "node",
        },
      },
    ],
  },
});
