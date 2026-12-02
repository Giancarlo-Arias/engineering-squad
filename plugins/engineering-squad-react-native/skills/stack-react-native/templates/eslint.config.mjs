// For Expo versions supporting flat config; preserve existing platform overrides.
import { defineConfig, globalIgnores } from "eslint/config";
import expoConfig from "eslint-config-expo/flat";
import prettier from "eslint-config-prettier";
export default defineConfig([
  expoConfig, prettier,
  globalIgnores([".expo/**", "dist/**", "coverage/**", "android/**", "ios/**"]),
  { files: ["**/*.{ts,tsx}"], rules: { "@typescript-eslint/no-explicit-any": "error" } }
]);
