import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.toml" },
    }),
  ],
  test: {
    // Tests under src/ and scripts/ do not need workerd and run in the root suite.
    include: ["test/**/*.test.ts"],
    setupFiles: ["./test/setup.ts"],
    deps: {
      optimizer: {
        ssr: {
          enabled: true,
          include: ["@prisma/client", "@prisma/adapter-d1", "graphql-depth-limit"],
          esbuildOptions: {
            conditions: ["workerd", "worker", "import", "default"],
          },
        },
      },
    },
  },
});
