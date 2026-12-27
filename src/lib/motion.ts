import { useEffect, type RefObject } from "react";

export const PINNED = "(min-width: 54rem) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";
export const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const clamp = (v: number) => Math.min(1, Math.max(0, v));

const updates = new Set<() => void>();
let queued = false;
function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; updates.forEach(u => u()); });
}

/** Calls `update` once now and once per frame while the page scrolls or resizes. */
export function onScroll(update: () => void) {
  if (!updates.size) { addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); }
  updates.add(update);
  update();
  return () => {
    updates.delete(update);
    if (!updates.size) { removeEventListener("scroll", queue); removeEventListener("resize", queue); }
  };
}

/** Sets --p on the element: 0 when its top is at `from` of the window's height, 1 when it reaches `to`. */
export function useRise(ref: RefObject<HTMLElement | null>, from: number, to: number) {
  useEffect(() => {
    if (prefersStill()) return;
    return onScroll(() => {
      const el = ref.current;
      if (el) el.style.setProperty("--p", String(clamp((from - el.getBoundingClientRect().top / innerHeight) / (from - to))));
    });
  }, [ref, from, to]);
}

/** Runs `then` once, when at least `share` of the element is on screen. */
export function onSeen(el: Element, share: number, then: () => void) {
  const seen = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { seen.disconnect(); then(); } }, { threshold: share });
  seen.observe(el);
  return () => seen.disconnect();
}
