import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Each page loads this module once. GSAP reverts the animations and
// their ScrollTriggers when the system motion preference changes.
const media = gsap.matchMedia();

export function onMotionEnabled(setup: () => void) {
    media.add("(prefers-reduced-motion: no-preference)", setup);
}

export { gsap, ScrollTrigger };
