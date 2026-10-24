"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { markIntroDone } from "@/lib/intro";
import { MARK_C_PATH, MARK_STAR_PATH, MARK_VIEWBOX } from "@/lib/logo-paths";

const SEEN_KEY = "crayora:seen";

// Bottom edge of the curtain (viewBox 0 0 100 100): flat ↔ sagging as it lifts.
const FLAT = "M0 0 L100 0 L100 0 Q50 0 0 0 Z";
const SAG = "M0 0 L100 0 L100 0 Q50 100 0 0 Z";

/**
 * First-load sequence: the C is drawn stroke by stroke while a counter runs,
 * the sparkle spins into place, then grows until it floods the screen and the
 * whole curtain lifts, its bottom edge bowing like fabric, to reveal the page.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const q = gsap.utils.selector(el);
      const counter = q("[data-counter]")[0] as HTMLElement;
      const seen = sessionStorage.getItem(SEEN_KEY) === "1";
      const speed = seen ? 0.55 : 1;
      document.documentElement.style.overflow = "hidden";

      const finish = () => {
        document.documentElement.style.overflow = "";
        lenisRef.current?.start();
        sessionStorage.setItem(SEEN_KEY, "1");
        el.style.display = "none";
        markIntroDone();
      };

      if (prefersReducedMotion()) {
        document.fonts.ready.then(() => gsap.to(el, { autoAlpha: 0, duration: 0.4, onComplete: finish }));
        return;
      }

      const progress = { value: 0 };
      const intro = gsap.timeline({ defaults: { ease: "crayora" } });
      intro
        .set(q("[data-c]"), { drawSVG: "0%", fillOpacity: 0 })
        .set(q("[data-star]"), { scale: 0, rotate: -180, transformOrigin: "50% 50%" })
        .to(q("[data-c]"), { drawSVG: "100%", duration: 1.4 * speed }, 0)
        .to(
          progress,
          {
            value: 100,
            duration: 1.9 * speed,
            ease: "power2.inOut",
            onUpdate: () => {
              counter.textContent = String(Math.round(progress.value)).padStart(3, "0");
            },
          },
          0,
        )
        .to(q("[data-bar]"), { scaleX: 1, duration: 1.9 * speed, ease: "power2.inOut" }, 0)
        .to(q("[data-c]"), { fillOpacity: 1, strokeOpacity: 0, duration: 0.5 * speed }, 1.2 * speed)
        .to(q("[data-star]"), { scale: 1, rotate: 0, duration: 0.9 * speed, ease: "back.out(2)" }, 1.1 * speed);

      const outro = () =>
        gsap
          .timeline({ onComplete: finish })
          .to(q("[data-meta]"), { autoAlpha: 0, y: 12, duration: 0.4, stagger: 0.05 })
          .to(q("[data-c]"), { scale: 0.6, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "crayora" }, 0.1)
          .to(q("[data-star]"), { rotate: 90, scale: 110, duration: 1.1, ease: "expo.in" }, 0.15)
          .set(el, { backgroundColor: "var(--color-indigo)" })
          // The flooded star overflows the curtain; hide it so it can't trail behind the lift.
          .set(q("[data-star]"), { autoAlpha: 0 })
          .addLabel("lift", ">-0.05")
          .to(el, { yPercent: -100, duration: 1.05, ease: "power4.inOut" }, "lift")
          .to(q("[data-curve] path"), { attr: { d: SAG }, duration: 0.5, ease: "power2.in" }, "lift")
          .to(q("[data-curve] path"), { attr: { d: FLAT }, duration: 0.55, ease: "power2.out" }, "lift+=0.5");

      Promise.all([new Promise<void>((r) => intro.eventCallback("onComplete", () => r())), document.fonts.ready]).then(
        outro,
      );
    },
    { scope: root },
  );

  // Hold smooth scrolling until the curtain lifts; finish() re-enables it.
  useEffect(() => {
    lenisRef.current = lenis;
    if (lenis && !window.__crayoraIntroDone) lenis.stop();
  }, [lenis]);

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] flex items-center justify-center bg-canvas"
      aria-hidden="true"
    >
      <svg data-curve className="absolute inset-x-0 top-full h-[18vh] w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={FLAT} fill="var(--color-indigo)" />
      </svg>
      <svg viewBox={MARK_VIEWBOX} className="w-24 overflow-visible sm:w-32" aria-hidden="true">
        <path
          data-c
          d={MARK_C_PATH}
          fill="var(--color-ink)"
          stroke="var(--color-ink)"
          strokeWidth={3}
          fillRule="evenodd"
        />
        <path data-star d={MARK_STAR_PATH} fill="var(--color-indigo)" />
      </svg>

      <div data-meta className="mono-label absolute bottom-8 left-4 sm:left-8">
        Crayora studio
      </div>
      <div
        data-meta
        data-counter
        className="absolute bottom-4 right-4 font-poster text-7xl tabular-nums text-ink sm:right-8 sm:text-9xl"
      >
        000
      </div>
      <div data-meta className="absolute inset-x-0 bottom-0 h-px bg-line">
        <div data-bar className="h-full origin-left scale-x-0 bg-indigo" />
      </div>
    </div>
  );
}
