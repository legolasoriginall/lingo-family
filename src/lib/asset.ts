/**
 * Base-path-aware asset URLs.
 *
 * The sandbox/Vercel build serves the app from `/` (BASE is empty).
 * The GitHub Pages static export serves it from `/lingo-family`
 * (NEXT_PUBLIC_BASE_PATH=/lingo-family at export-build time).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(p: string): string {
  if (!p.startsWith("/")) return p;
  return `${BASE_PATH}${p}`;
}
