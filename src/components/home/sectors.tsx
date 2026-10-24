"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { sectorImage, sectors } from "@/data/sectors";
import { sectorIcons } from "@/lib/sector-icons";
import { Sparkle } from "@/components/brand/logo";
import { SplitReveal } from "@/components/ui/split-reveal";
import { TransitionLink } from "@/components/ui/transition-link";

const STEP = 360 / sectors.length;

/**
 * Sector wall. The section pins and scrolling turns a 3D cylinder of photo
 * cards (it also drifts on its own), while a counter tracks the card facing the
 * viewer. Two CSS marquees of sector names close the section. With reduced
 * motion the cylinder becomes a plain grid. `heading={false}` drops the title
 * block when the page already has one (the /sectors page).
 */
export function Sectors({ heading = true }: { heading?: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ring = el.querySelector<HTMLElement>("[data-ring]")!;
        const drift = el.querySelector<HTMLElement>("[data-drift]")!;
        const num = el.querySelector<HTMLElement>("[data-active-num]")!;
        const name = el.querySelector<HTMLElement>("[data-active-name]")!;
        const cards = gsap.utils.toArray<HTMLElement>("[data-sector]", ring);

        gsap.from(el.querySelector("[data-stage]"), {
          scale: 0.7,
          autoAlpha: 0,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: el.querySelector("[data-stage]"), start: "top 80%", once: true },
        });

        const idle = gsap.to(drift, { rotationY: -360, duration: 140, ease: "none", repeat: -1 });
        gsap.to(ring, {
          rotationY: -360 + STEP,
          ease: "none",
          scrollTrigger: { trigger: el.querySelector("[data-pin]"), start: "top top", end: "+=220%", pin: true, scrub: 1 },
        });

        // Highlight the card facing the viewer and keep the counter in sync.
        let current = -1;
        const track = () => {
          const total = Number(gsap.getProperty(ring, "rotationY")) + Number(gsap.getProperty(drift, "rotationY"));
          const i = gsap.utils.wrap(0, sectors.length, Math.round(-total / STEP));
          if (i === current) return;
          cards[current]?.classList.remove("is-active");
          cards[i].classList.add("is-active");
          current = i;
          num.textContent = String(i + 1).padStart(2, "0");
          name.textContent = sectors[i].name;
          gsap.fromTo([num, name], { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, overwrite: true });
        };
        gsap.ticker.add(track);
        return () => {
          gsap.ticker.remove(track);
          idle.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const names = (hidden: boolean, offset: number) =>
    [...sectors.slice(offset), ...sectors.slice(0, offset)].map((s, i) => (
      <li key={`${s.name}-${hidden}`} aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-6 pr-6 md:gap-10 md:pr-10">
        <span className={i % 2 ? "text-outline" : "text-ink"}>{s.name}</span>
        <Sparkle className="size-6 shrink-0 text-indigo md:size-9" />
      </li>
    ));

  return (
    <section ref={root} id="sectors" className="scroll-mt-24 overflow-x-clip py-24 md:py-36" aria-labelledby="sectors-title">
      {heading && (
        <div className="shell grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="fx-up mono-label">/ Sectors we build for</p>
            <SplitReveal id="sectors-title" className="display-lg mt-6 max-w-[15ch]">
              Every kind of business. <span className="text-outline">One studio.</span>
            </SplitReveal>
          </div>
          <p className="fx-up max-w-[42ch] text-lg leading-relaxed text-mute lg:col-span-4">
            Real estate, builders, perfume brands, construction firms, e-commerce stores and {sectors.length - 5} more sectors.
            Websites, apps and reels shaped around how each one actually sells.{" "}
            <TransitionLink href="/sectors" className="link-underline font-semibold text-ink">
              Explore every sector
            </TransitionLink>
          </p>
        </div>
      )}

      {/* Animated: a pinned 3D cylinder. Hidden for reduced motion, where the grid below shows instead. */}
      <div data-pin className="relative h-[100svh] motion-reduce:hidden">
        <div data-stage className="absolute inset-0 flex items-center justify-center [perspective:1500px]">
          <div className="[--card:150px] [--r:calc(var(--card)*24*1.12/6.2832)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--r)*-1))] md:[--card:220px]">
            <div data-drift className="[transform-style:preserve-3d]">
              <ul data-ring className="relative [transform-style:preserve-3d]">
                {sectors.map((s, i) => {
                  const SectorGlyph = sectorIcons[s.icon];
                  return (
                    <li
                      key={s.name}
                      data-sector
                      className="group/card absolute left-1/2 top-1/2 h-[calc(var(--card)*1.3)] w-[var(--card)] overflow-hidden rounded-[1.25rem] border border-white/60 bg-ink shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-500 [backface-visibility:hidden] md:rounded-[var(--radius-panel)] [&.is-active]:border-indigo [&.is-active]:shadow-[0_30px_70px_-20px_rgb(75_63_255/0.75)]"
                      style={{
                        transform: `translate(-50%, -50%) rotateY(${i * STEP}deg) translateZ(var(--r))`,
                      }}
                    >
                      <Image
                        src={sectorImage(s)}
                        alt={s.photo}
                        fill
                        sizes="(min-width: 768px) 220px, 150px"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-crayora)] group-[.is-active]/card:scale-105"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(12_18_41/0.15)_0%,rgb(12_18_41/0.1)_35%,rgb(12_18_41/0.88)_100%)]" />
                      <div className="relative flex h-full flex-col justify-between p-4 text-white md:p-5">
                        <div className="flex items-start justify-between">
                          <span className="grid size-10 place-items-center rounded-full border border-white/40 bg-white/25 transition-colors duration-500 group-[.is-active]/card:border-indigo group-[.is-active]/card:bg-indigo md:size-12">
                            <SectorGlyph weight="duotone" className="size-5 md:size-6" />
                          </span>
                          <span className="font-mono text-xs text-white/75">{String(i + 1).padStart(2, "0")}</span>
                        </div>
                        <div>
                          <h3 lang="en" className="hyphens-auto font-display text-[0.875rem] font-extrabold uppercase leading-[0.95] tracking-tight [font-stretch:72%] md:text-xl">
                            {s.name}
                          </h3>
                          <p className="mt-2 hidden text-sm leading-snug text-white/80 md:block">{s.line}</p>
                          {s.proof && <p className="mt-2 truncate font-mono text-[0.7rem] uppercase tracking-wider text-[#c9c2ff] md:mt-3">{s.proof}</p>}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Live counter for the card facing the viewer. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[16svh] flex md:bottom-[8svh] flex-col items-center gap-2 text-center" aria-hidden="true">
          <span className="font-poster text-6xl tabular-nums md:text-8xl">
            <span data-active-num className="inline-block">01</span>
            <span className="text-outline"> / {sectors.length}</span>
          </span>
          <span data-active-name className="mono-label inline-block">
            {sectors[0].name}
          </span>
        </div>
      </div>

      {/* Reduced motion (and crawlers): the same sectors as a grid. */}
      <ul className="shell mt-14 hidden gap-3 sm:grid-cols-2 lg:grid-cols-4 motion-reduce:grid">
        {sectors.map((s) => {
          const SectorGlyph = sectorIcons[s.icon];
          return (
            <li key={s.name} className="glass flex gap-4 overflow-hidden rounded-[var(--radius-panel)] p-3">
              <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
                <Image src={sectorImage(s)} alt={s.photo} fill sizes="80px" className="object-cover" />
              </span>
              <SectorGlyph weight="duotone" className="mt-1 size-6 shrink-0 text-indigo" />
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight">{s.name}</h3>
                <p className="mt-1 text-sm text-mute">{s.line}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="marquee-pause mt-10 flex flex-col gap-3 font-poster text-5xl uppercase md:mt-16 md:text-7xl" aria-hidden="true">
        <div className="overflow-hidden">
          <ul className="marquee-track flex w-max [--marquee-speed:80s]">
            {names(false, 0)}
            {names(true, 0)}
          </ul>
        </div>
        <div className="overflow-hidden">
          <ul className="marquee-track is-reverse flex w-max [--marquee-speed:90s]">
            {names(false, 12)}
            {names(true, 12)}
          </ul>
        </div>
      </div>
    </section>
  );
}
