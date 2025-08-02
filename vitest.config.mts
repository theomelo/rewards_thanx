import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
    plugins: [react(), tsconfigPaths()],
    test: {
        globals: true,
        include: ["app/frontend/spec/**/*.spec.tsx"],
        setupFiles: [
            "app/frontend/spec/support/setup.ts",
            "app/frontend/spec/support/polyfill.ts"
        ],
    }
})
