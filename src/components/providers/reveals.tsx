"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/intro";

// [selector, hidden state, trigger start]
const reveals: [string, gsap.TweenVars, string][] = [
  [".fx-up", { autoAlpha: 0, y: 60 }, "top 92%"],
  [".fx-fade", { autoAlpha: 0 }, "top 94%"],
  [".fx-scale", { autoAlpha: 0, scale: 0.92 }, "top 90%"],
];

/**
 * Utility-class reveals that any page can opt into without its own GSAP code:
 * .fx-up / .fx-fade / .fx-scale rise in as batches, .fx-clip frames open from an
 * inset as they scroll (the image inside is never cropped once open) and .tilt
 * cards lean toward the pointer. Re-runs on every route change.
 */
export function Reveals() {
  const pathname = usePathname();

  useGSAP(
    (_, contextSafe) => {
      const main = document.getElementById("main");
      if (!main) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () =>
        // Wait for the preloader: by then the page has hydrated (styling the DOM any
        // earlier trips React's hydration check) and the curtain still hides the swap.
        // contextSafe keeps these late-created tweens in this context so a route change reverts them.
        onIntroDone(
          contextSafe!(() => {
            reveals.forEach(([sel, from, start]) => {
              const els = gsap.utils.toArray<HTMLElement>(sel, main);
              if (!els.length) return;
              gsap.set(els, from);
              ScrollTrigger.batch(els, {
                start,
                once: true,
                onEnter: (batch) =>
                  gsap.to(batch, { autoAlpha: 1, y: 0, scale: 1, duration: 1.1, stagger: 0.09, overwrite: true }),
              });
            });

            gsap.utils.toArray<HTMLElement>(".fx-clip", main).forEach((el) => {
              gsap.fromTo(
                el,
                { clipPath: "inset(12% 8% 12% 8% round 24px)" },
                {
                  clipPath: "inset(0% 0% 0% 0% round 24px)",
                  ease: "none",
                  scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: true },
                },
              );
            });
          }),
        ),
      );

      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const cleanups = gsap.utils.toArray<HTMLElement>(".tilt", main).map((el) => {
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            el.style.setProperty("--mx", `${px * 100}%`);
            el.style.setProperty("--my", `${py * 100}%`);
            gsap.to(el, { rotateY: (px - 0.5) * 8, rotateX: (0.5 - py) * 8, transformPerspective: 900, duration: 0.6, ease: "power2.out" });
          };
          const leave = () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 1, ease: "elastic.out(1, 0.5)" });
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          return () => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          };
        });
        return () => cleanups.forEach((c) => c());
      });

      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
