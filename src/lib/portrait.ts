import { join } from "node:path";
import { site } from "@/content/site";
import { publicAssetExists } from "./assets";
import { readImageSize } from "./image-size";

/**
 * Server-only: the hero portrait if public/images/portrait.webp (or the src set in site.ts) exists at
 * build time, with its real dimensions; otherwise null and the hero shows the "DM" monogram.
 */
export function getPortrait() {
  const { src, alt } = site.hero.portrait;
  if (!publicAssetExists(src)) return null;
  const size = readImageSize(join(process.cwd(), "public", src));
  return size ? { src, alt, ...size } : null;
}
