// For current flat-config Next.js releases; check installed version before merging.
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";
export default defineConfig([
  ...nextVitals, ...nextTypescript, prettier,
  globalIgnores([".next/**", "out/**", "coverage/**", "next-env.d.ts"]),
  { files: ["**/*.{ts,tsx}"], rules: { "@typescript-eslint/no-explicit-any": "error" } }
]);
