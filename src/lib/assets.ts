import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Server-only: true when a /public asset exists at build time. Lets project images appear as soon as
 * they're dropped into /public at the path set in site.ts — no flag to flip.
 */
export function publicAssetExists(src: string) {
  return src.startsWith("/") && existsSync(join(process.cwd(), "public", src));
}
