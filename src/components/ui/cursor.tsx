"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Dot + trailing ring cursor for mouse and trackpad users. Hovering a link or
 * button grows the ring; an element with data-cursor="View" swells it into a
 * labelled disc. Touch devices keep their native behaviour.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion()) return;
    document.documentElement.classList.add("has-cursor");

    const dot = el.querySelector(".cursor__dot")!;
    const ring = el.querySelector(".cursor__ring")!;
    const label = el.querySelector(".cursor__label")!;
    const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3" });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      el.classList.add("is-on");
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      const hot = t.closest("a, button, label, input, textarea, select, [role=button]");
      el.classList.toggle("is-label", !!labelled);
      el.classList.toggle("is-hover", !labelled && !!hot);
      label.textContent = labelled?.dataset.cursor ?? "";
    };
    const down = () => gsap.to(ring, { scale: 0.8, duration: 0.2 });
    const up = () => gsap.to(ring, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const leave = () => el.classList.remove("is-on");

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} className="cursor" aria-hidden="true">
      <div className="cursor__dot" />
      <div className="cursor__ring">
        <span className="cursor__label" />
      </div>
    </div>
  );
}
