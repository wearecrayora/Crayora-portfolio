"use client";

import { useRef } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Sparkle } from "@/components/brand/logo";
import { site } from "@/data/site";
import { Magnetic } from "@/components/ui/magnetic";
import { TransitionLink } from "@/components/ui/transition-link";
import { SplitReveal } from "@/components/ui/split-reveal";

const SPARKS = 12;

/**
 * Closing call to action: an indigo disc floods the section as it scrolls in,
 * and a 3D ring of sparkles spins behind the button, speeding up with scroll.
 */
export function CtaBlock() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-flood]",
          { scale: 0.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 10%", scrub: true },
          },
        );

        const ring = root.current!.querySelector<HTMLElement>("[data-ring]")!;
        let rot = 0;
        let boost = 0;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            boost = Math.abs(self.getVelocity()) / 60;
          },
        });
        const tick = () => {
          if (!st.isActive) return;
          boost *= 0.94;
          rot += 0.3 + boost * 0.05;
          gsap.set(ring, { rotateZ: rot, rotateY: Math.sin(rot * 0.025) * 38, rotateX: Math.cos(rot * 0.018) * 14 });
        };
        gsap.ticker.add(tick);
        gsap.from("[data-ring-wrap]", {
          scale: 0.4,
          autoAlpha: 0,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 60%", once: true },
        });
        return () => gsap.ticker.remove(tick);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate overflow-hidden py-32 md:py-48" aria-labelledby="cta-title">
      <div
        data-flood
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[170vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo"
      />
      <div
        data-ring-wrap
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18vw] top-6 -z-10 size-[80vw] [perspective:900px] md:-right-[4vw] md:top-1/2 md:size-[min(46vw,620px)] md:-translate-y-1/2"
      >
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgb(186_164_255/0.55),transparent)] blur-2xl" />
        <div data-ring className="absolute inset-0 [transform-style:preserve-3d]">
          {Array.from({ length: SPARKS }).map((_, i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 -ml-[6%] -mt-[6%] block size-[12%]"
              style={{ transform: `rotateZ(${(360 / SPARKS) * i}deg) translateY(-260%)` }}
            >
              <Sparkle className="size-full text-white/80" />
            </span>
          ))}
        </div>
      </div>
      <div className="shell flex flex-col items-start gap-10 md:gap-14">
        <SplitReveal id="cta-title" by="words" className="display-xl max-w-[12ch] text-white">
          Got an idea? Let&apos;s make it <span className="text-script !text-white">loud.</span>
        </SplitReveal>
        <div className="flex w-full flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2 text-lg text-white/80">
            <a href={`mailto:${site.email}`} className="link-underline w-fit text-white">
              {site.email}
            </a>
            <a href={site.phoneHref} className="link-underline w-fit">
              {site.phone}
            </a>
          </div>
          <Magnetic strength={0.45}>
            <TransitionLink
              href="/contact"
              className="group grid size-44 place-items-center rounded-full bg-ink text-center text-canvas transition-transform duration-300 active:scale-95 md:size-56"
            >
              <span className="flex max-w-[8ch] flex-col items-center gap-2 text-center font-display text-2xl font-extrabold uppercase leading-[0.95] [font-stretch:72%] md:text-3xl">
                <ArrowUpRight weight="bold" className="size-7 transition-transform duration-500 group-hover:rotate-45" />
                Start a project
              </span>
            </TransitionLink>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
