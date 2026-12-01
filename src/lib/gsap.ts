// GSAP + ScrollTrigger. Only import this from lazily loaded modules; components use loadGsap()
// (lib/gsap-loader) so GSAP stays out of the initial bundle and loads after first paint.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "power3.out", duration: 0.9 });

export { gsap, ScrollTrigger };
export { EASE, MOTION_QUERY } from "./motion";

export async function loadSplitText() {
  const { SplitText } = await import("gsap/SplitText");
  gsap.registerPlugin(SplitText);
  return SplitText;
}
