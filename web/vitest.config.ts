import { fileURLToPath } from "node:url";

import { getViteConfig } from "astro/config";
import type {} from "vitest/config";

export default getViteConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
