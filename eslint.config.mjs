import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  // Keep the starter on the flat config export that actually runs under the pinned ESLint/Next toolchain.
  ...nextCoreWebVitals,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generated, not hand-edited: compiled WASM bindings and the GitHub Pages export.
    "public/wasm/**",
    "docs/**",
  ]),
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      // Client-only values (localStorage, navigator, clock, randomness) must be
      // applied after mount so server and client markup match. The React
      // Compiler rule flags that legitimate SSR pattern, so keep it advisory.
      "react-hooks/set-state-in-effect": "warn",
      // Assets are plain files under public/ served through the `asset()`
      // basePath helper (including the static GitHub Pages export), so next/image
      // optimization does not apply here.
      "@next/next/no-img-element": "off",
      // Fonts are loaded from CDNs in the App Router root layout <head>;
      // next/font would require build-time network access.
      "@next/next/no-page-custom-font": "off",
    },
  },
]);
