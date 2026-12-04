import js from "@eslint/js";
import next from "@next/eslint-plugin-next";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores([
    ".next/**",
    "out/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ["app/**/*.tsx", "components/**/*.tsx"],
    extends: [
      next.configs["core-web-vitals"],
      reactHooks.configs.flat.recommended,
    ],
    rules: {
      // Static routes use browser navigation without framework prefetch.
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  {
    files: ["public/*.js"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["scripts/*.mjs"],
    languageOptions: { globals: globals.node },
  },
]);
