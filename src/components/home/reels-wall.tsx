"use client";

import { useRef } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { compact, instagramUrl, socialAccounts, topReels } from "@/data/social";
import { services } from "@/data/services";
import { SplitReveal } from "@/components/ui/split-reveal";
import { TransitionLink } from "@/components/ui/transition-link";
import { ReelCard } from "@/components/social/reel-card";

const socialSlug = services.find((s) => s.key === "social")!.slug;
const best = topReels[0];

/**
 * Top ten reels from a selection of the accounts we run. Large screens: two columns drift in
 * opposite directions around a sticky heading and each reel flips in (3D) as it
 * arrives. Phones and tablets: a swipeable strip with snap points.
 */
export function ReelsWall() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const range = { trigger: el.querySelector("[data-cols]"), start: "top bottom", end: "bottom top", scrub: true };
        gsap.to(el.querySelector("[data-col-a]"), { yPercent: -8, ease: "none", scrollTrigger: range });
        gsap.fromTo(el.querySelector("[data-col-b]"), { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: range });
        gsap.utils.toArray<HTMLElement>("[data-cols] [data-reel]", el).forEach((card, i) => {
          gsap.fromTo(
            card,
            { rotateY: i % 2 ? -110 : 110, autoAlpha: 0.2, transformPerspective: 1200 },
            { rotateY: 0, autoAlpha: 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 88%", once: true } },
          );
        });
      });
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from(root.current!.querySelectorAll("[data-strip] [data-reel]"), {
          x: 80,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          scrollTrigger: { trigger: root.current!.querySelector("[data-strip]"), start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Rendered once per layout; only the large-screen copy carries the id the section is labelled by.
  const heading = (id?: string) => (
    <div className="flex flex-col gap-6">
      <p className="fx-up mono-label">/ Social media we run</p>
      <SplitReveal id={id} className="display-lg max-w-[11ch] lg:!text-[clamp(2.5rem,4.4vw,4.5rem)]">
        Reels that <span className="text-script">move</span> people.
      </SplitReveal>
      <p className="fx-up max-w-[40ch] text-lg leading-relaxed text-mute">
        Standout reels from a few of the brands we manage, ranked. Our top reel alone pulled{" "}
        {best.likes ? `${compact(best.likes)} likes` : "thousands of views"} for a local dealership.
      </p>
      <ul className="fx-up flex flex-wrap gap-2">
        {socialAccounts.map((a) => (
          <li key={a.handle}>
            <a href={instagramUrl(a.handle)} target="_blank" rel="noopener noreferrer" className="chip transition-colors hover:border-ink hover:text-ink">
              @{a.handle}
            </a>
          </li>
        ))}
      </ul>
      <TransitionLink href={`/services/${socialSlug}`} className="fx-up group inline-flex w-fit items-center gap-2 font-semibold">
        <span className="link-underline">See our social media work</span>
        <ArrowUpRight weight="bold" className="size-4 transition-transform duration-500 group-hover:rotate-45" />
      </TransitionLink>
    </div>
  );

  return (
    <section ref={root} id="reels" className="scroll-mt-24 overflow-x-clip py-24 md:py-36" aria-labelledby="reels-title">
      {/* Large screens */}
      <div data-cols className="shell hidden grid-cols-[1fr_minmax(0,0.9fr)_1fr] items-start gap-10 lg:grid">
        <div data-col-a className="flex flex-col gap-8 pt-[30vh]">
          {topReels.filter((_, i) => i % 2 === 0).map((r) => (
            <ReelCard key={r.code} reel={r} rank={topReels.indexOf(r) + 1} />
          ))}
        </div>
        <div className="sticky top-[18vh]">{heading("reels-title")}</div>
        <div data-col-b className="flex flex-col gap-8">
          {topReels.filter((_, i) => i % 2 === 1).map((r) => (
            <ReelCard key={r.code} reel={r} rank={topReels.indexOf(r) + 1} />
          ))}
        </div>
      </div>

      {/* Phones and tablets */}
      <div className="lg:hidden">
        <div className="shell">{heading()}</div>
        <div
          data-strip
          className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] md:px-[4vw]"
          data-lenis-prevent-wheel
        >
          {topReels.map((r, i) => (
            <ReelCard key={r.code} reel={r} rank={i + 1} className="w-[78vw] shrink-0 snap-center sm:w-[44vw]" />
          ))}
        </div>
      </div>
    </section>
  );
}
