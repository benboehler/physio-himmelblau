import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import ts from "typescript-eslint";

export default defineConfig(
    globalIgnores([".astro/**", "dist/**", "playwright-report/**", "test-results/**", "reports/**"]),
    js.configs.recommended,
    {
        files: ["**/*.mjs"],
        languageOptions: { globals: globals.node },
    },
    {
        files: ["**/*.ts"],
        extends: [ts.configs.recommended],
        languageOptions: { globals: globals.browser },
    },
    ...astro.configs.recommended,
    {
        files: ["**/*.astro"],
        languageOptions: { parserOptions: { parser: ts.parser } },
    },
);
