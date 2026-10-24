"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/intro";
import { cn } from "@/lib/cn";

type Props = { word: string; as?: "h1" | "h2"; className?: string; id?: string; style?: React.CSSProperties };

/**
 * Screen-wide display word. Each letter rises out of its own mask once the
 * preloader lifts, leans toward the pointer as it moves across the word, and
 * the whole word drifts up and fades as the page scrolls away from it.
 */
export function GiantWord({ word, as: Tag = "h1", className, id, style }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el) return;
      const letters = gsap.utils.toArray<HTMLElement>("[data-letter]", el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(letters, { yPercent: 110 });
        const stop = onIntroDone(
          contextSafe!(() => {
            gsap.to(letters, { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.06, delay: 0.25 });
          }),
        );
        gsap.to(el, {
          yPercent: -16,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 20%", end: "bottom top", scrub: true },
        });
        return stop;
      });

      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const move = (e: PointerEvent) => {
          letters.forEach((l) => {
            const r = l.getBoundingClientRect();
            const d = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
            gsap.to(l, { skewX: -d * 10, duration: 0.8, ease: "power3.out" });
          });
        };
        const leave = () => gsap.to(letters, { skewX: 0, duration: 1, ease: "elastic.out(1, 0.4)" });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag
      ref={ref}
      id={id}
      style={style}
      aria-label={word}
      className={cn("flex w-full justify-between font-poster uppercase leading-[0.86]", className)}
    >
      {word.split("").map((c, i) => (
        // Clip vertically only: the mask hides the rising letter without trimming wide glyphs.
        <span key={i} aria-hidden="true" className="inline-block pb-[0.06em] [overflow-x:visible] [overflow-y:clip]">
          <span data-letter className={cn("inline-block origin-bottom", i % 2 === 1 && "text-outline")}>
            {c}
          </span>
        </span>
      ))}
    </Tag>
  );
}
