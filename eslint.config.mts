import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import { defineConfig, globalIgnores } from "eslint/config";
import stylistic from "@stylistic/eslint-plugin";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: {
      js,
      "@stylistic": stylistic
    },
    rules: {
      "@stylistic/quotes": ["error", "double"],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { "argsIgnorePattern": "^_" }
      ],
      "semi-style": ["error", "last"],
      "@stylistic/object-curly-spacing": ["error", "always", { "objectsInObjects": false }]
    },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser }
  },
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  pluginReact.configs.flat.recommended,
  {
    settings: {
      react: {
        version: "detect"
      }
    }
  },
  globalIgnores([
    ".yarn/*",
    "./**/application_visit.ts",
    "public/**/*",
    "app/assets/builds",
    "app/frontend/components/ui/**/*",
    "app/frontend/spec/support/polyfill.ts"
  ])
]);
