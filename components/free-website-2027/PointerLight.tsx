"use client";

/**
 * PointerLight: tells the hover styles in app/free-website/free-website.css
 * where the cursor is. One listener for the page; every [data-light] element
 * under the cursor gets --mx/--my (px from its top left) and --nx/--ny
 * (-0.5 to 0.5 from its centre). Mouse only: touch never triggers it.
 */
import { useEffect } from "react";

export function PointerLight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let lit: HTMLElement[] = [];
    let frame = 0;
    let last: PointerEvent | null = null;

    const settle = (el: HTMLElement) => {
      el.style.setProperty("--nx", "0");
      el.style.setProperty("--ny", "0");
    };

    const update = () => {
      frame = 0;
      if (!last) return;
      const next: HTMLElement[] = [];
      let el = last.target instanceof Element ? last.target.closest<HTMLElement>("[data-light]") : null;
      while (el) {
        next.push(el);
        el = el.parentElement?.closest<HTMLElement>("[data-light]") ?? null;
      }
      const boxes = next.map((n) => n.getBoundingClientRect());
      lit.filter((n) => !next.includes(n)).forEach(settle);
      next.forEach((n, i) => {
        const b = boxes[i];
        const x = last!.clientX - b.left;
        const y = last!.clientY - b.top;
        n.style.setProperty("--mx", `${x.toFixed(1)}px`);
        n.style.setProperty("--my", `${y.toFixed(1)}px`);
        n.style.setProperty("--nx", (x / b.width - 0.5).toFixed(3));
        n.style.setProperty("--ny", (y / b.height - 0.5).toFixed(3));
      });
      lit = next;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      last = null;
      lit.forEach(settle);
      lit = [];
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
