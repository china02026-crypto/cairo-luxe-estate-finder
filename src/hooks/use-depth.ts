import { useEffect, type PointerEvent } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Drives the scroll part of the depth effect for the whole page:
 * - [data-hero-media] gets --p, how far the hero has scrolled away (0..1)
 * - [data-depth] gets --sy, where the element sits in the viewport (-1..1)
 */
export function useScrollDepth() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      const hero = document.querySelector<HTMLElement>("[data-hero-media]");
      if (hero) {
        hero.style.setProperty("--p", Math.min(1, Math.max(0, window.scrollY / vh)).toFixed(3));
      }
      document.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const centre = rect.top + rect.height / 2;
        const offset = Math.min(1, Math.max(-1, (centre - vh / 2) / (vh / 2)));
        el.style.setProperty("--sy", offset.toFixed(3));
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}

/** Pointer handlers that set --mx/--my (-1..1) on the element for the 3D tilt. */
export const depthPointerHandlers = {
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || prefersReducedMotion()) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty("--mx", x.toFixed(3));
    el.style.setProperty("--my", y.toFixed(3));
  },
  onPointerLeave(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty("--mx", "0");
    event.currentTarget.style.setProperty("--my", "0");
  },
};
