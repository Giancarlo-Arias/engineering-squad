import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: { environment: "node", exclude: ["**/node_modules/**", "**/.next/**", "**/e2e/**"] }
});
// Use // @vitest-environment jsdom in UI tests and install jsdom with approval.
