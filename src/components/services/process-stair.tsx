"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { process } from "@/data/services";
import { Sparkle } from "@/components/brand/logo";
import { SplitReveal } from "@/components/ui/split-reveal";

/**
 * How we work, as a staircase. Large screens: the section pins and each stage
 * card rises from below the fold with a slight spin, settling one step lower
 * than the last, and its big number climbs in after it. Smaller screens: the
 * cards simply rise in as they scroll into view.
 */
export function ProcessStair() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stair]", root.current);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=200%", pin: true, scrub: 0.8 },
        });
        cards.forEach((c, i) => {
          tl.fromTo(
            c,
            { y: () => window.innerHeight, rotate: 8, autoAlpha: 0 },
            { y: 0, rotate: 0, autoAlpha: 1, duration: 1, ease: "power3.out" },
            i * 0.8,
          ).fromTo(
            c.querySelector("[data-stair-num]"),
            { yPercent: 70, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 0.6 },
            i * 0.8 + 0.4,
          );
        });
        tl.to({}, { duration: 0.6 });
      });
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-stair]", root.current).forEach((c) =>
          gsap.from(c, { y: 80, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 90%", once: true } }),
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-hidden lg:flex lg:min-h-[100svh] lg:items-center" aria-labelledby="how-title">
      <div className="shell grid w-full gap-12 py-24 md:py-32 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-3">
          <p className="mono-label">/ Process</p>
          <SplitReveal id="how-title" className="display-md mt-6">
            How we <span className="text-script">work</span>
          </SplitReveal>
          <p className="mt-6 max-w-[34ch] text-mute">Four stages, one team, a fixed plan before any work starts.</p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
          {process.map((step, i) => (
            <li
              key={step.title}
              data-stair
              className="glass-strong relative flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-[var(--radius-panel)] p-6 lg:mt-[calc(var(--i)*4.5rem)]"
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="flex items-start justify-between">
                <span data-stair-num className="font-poster text-7xl text-indigo">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Sparkle className="size-6 text-indigo/60" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{step.body}</p>
                <span className="chip mt-4 !text-ink">{step.output}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
