"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { countries, countryByCode, type CountryCode } from "@/data/countries";
import { projects } from "@/data/projects";
import { TransitionLink } from "@/components/ui/transition-link";
import { cn } from "@/lib/cn";

type CountryFilter = CountryCode | "all";

const isCountry = (v: string | null): v is CountryCode => countries.some((c) => c.code === v);

/**
 * The full archive, one project per line. Rows draw their rule and rise in as
 * they scroll into view. On desktop, hovering a row floods it indigo, unfolds
 * the summary and stack, and a screenshot preview trails the pointer. Phones
 * get a thumbnail on every row instead. Country chips filter with a Flip.
 */
export function WorkArchive() {
  // Server HTML always lists every project (crawlable); a ?country= link filters after hydration.
  const [country, setCountry] = useState<CountryFilter>("all");
  const [hovered, setHovered] = useState<string | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const filtered = useMemo(() => projects.filter((p) => country === "all" || p.country === country), [country]);
  const active = projects.find((p) => p.slug === hovered);

  const change = (next: CountryFilter) => {
    if (list.current) flipState.current = Flip.getState(list.current.querySelectorAll("[data-flip-id]"));
    setCountry(next);
    window.history.replaceState(null, "", next === "all" ? "/work" : `/work?country=${next}`);
  };

  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("country");
    if (!isCountry(initial)) return;
    const id = requestAnimationFrame(() => {
      if (list.current) flipState.current = Flip.getState(list.current.querySelectorAll("[data-flip-id]"));
      setCountry(initial);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Animate rows from their old positions to the new list.
  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state || !list.current) return;
    flipState.current = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Flip.from(state, {
      targets: list.current.querySelectorAll("[data-flip-id]"),
      duration: 0.7,
      ease: "crayora-out",
      stagger: 0.02,
      absolute: false,
      scale: false,
      simple: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [country]);

  // Scroll-in: each row's rule draws left to right and its text rises out of a mask.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]", list.current);
        rows.forEach((row) => {
          gsap.set(row.querySelector("[data-rule]"), { scaleX: 0 });
          gsap.set(row.querySelectorAll("[data-rise]"), { yPercent: 110 });
        });
        ScrollTrigger.batch(rows, {
          start: "top 94%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch.map((r) => r.querySelector("[data-rule]")), { scaleX: 1, duration: 1.2, ease: "expo.out", stagger: 0.08 });
            gsap.to(batch.flatMap((r) => Array.from(r.querySelectorAll("[data-rise]"))), {
              yPercent: 0,
              duration: 1,
              ease: "expo.out",
              stagger: 0.03,
            });
          },
        });
      });
      return () => mm.revert();
    },
    { scope: list },
  );

  // Desktop hover: unfold the hovered row's details.
  useEffect(() => {
    if (!list.current) return;
    list.current.querySelectorAll<HTMLElement>("[data-details]").forEach((d) => {
      const open = d.dataset.details === hovered;
      gsap.to(d, { height: open ? "auto" : 0, duration: 0.7, ease: "expo.inOut", overwrite: true });
      if (open) {
        gsap.fromTo(d.querySelectorAll("[data-chip]"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.04, delay: 0.2 });
      }
    });
  }, [hovered]);

  // Desktop hover: the preview follows the pointer with a little lag and tilt.
  useGSAP(() => {
    const el = preview.current;
    if (!el) return;
    // Centre on the pointer through GSAP so its x/y and scale share one transform.
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
    const mm = gsap.matchMedia();
    mm.add("(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });
      const rTo = gsap.quickTo(el, "rotate", { duration: 0.9, ease: "power3.out" });
      let lastX = 0;
      const move = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        rTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
        lastX = e.clientX;
      };
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  });

  useEffect(() => {
    const el = preview.current;
    if (!el || !window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) return;
    gsap.to(el, { scale: hovered ? 1 : 0, autoAlpha: hovered ? 1 : 0, duration: 0.5, ease: hovered ? "back.out(1.6)" : "power3.in" });
  }, [hovered]);

  const countFor = (code: CountryFilter) => projects.filter((p) => code === "all" || p.country === code).length;
  const hover = (slug: string | null) => {
    if (window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) setHovered(slug);
  };

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 border-b border-white/70 bg-canvas/55 px-4 py-4 backdrop-blur-2xl backdrop-saturate-150 transition-[top] duration-500 ease-[var(--ease-crayora)] md:top-[4.5rem] md:mx-0 md:px-0 [html[data-header=hidden]_&]:top-0">
        <div role="group" aria-label="Filter by country" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0">
          {(["all", ...countries.map((c) => c.code)] as CountryFilter[]).map((code) => {
            const label = code === "all" ? "All countries" : code === "global" ? "Global" : countryByCode[code].name;
            const selected = country === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={selected}
                onClick={() => change(code)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-300",
                  selected ? "border-indigo bg-indigo text-white" : "border-line-strong text-mute hover:border-ink hover:text-ink",
                )}
              >
                {label}
                <span className={cn("font-mono text-xs", selected ? "text-white/80" : "text-dim")}>{countFor(code)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mono-label mt-12 hidden grid-cols-12 gap-6 px-4 pb-4 lg:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-6">Project</span>
        <span className="col-span-3">Type and client location</span>
        <span className="col-span-2 text-right">Year</span>
      </div>

      <ol ref={list} className="mt-8 lg:mt-0" onPointerLeave={() => hover(null)}>
        {filtered.map((p, i) => {
          const c = countryByCode[p.country];
          return (
            <li key={p.slug} data-flip-id={p.slug} data-row className="relative">
              <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-line-strong" />
              <TransitionLink
                href={`/work/${p.slug}`}
                data-cursor="View"
                onPointerEnter={() => hover(p.slug)}
                onFocus={() => hover(p.slug)}
                className="group relative isolate block overflow-hidden px-1 py-6 transition-colors duration-500 ease-[var(--ease-crayora)] md:py-8 lg:px-4 lg:hover:text-white"
              >
                {/* Indigo fill that rises from below on hover (desktop). */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 hidden translate-y-full bg-indigo transition-transform duration-500 ease-[var(--ease-crayora)] group-hover:translate-y-0 lg:block"
                />
                <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 lg:grid-cols-12 lg:gap-6">
                  <span className="overflow-hidden font-mono text-sm text-indigo-hi transition-colors lg:group-hover:text-white/70 lg:col-span-1">
                    <span data-rise className="inline-block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="min-w-0 overflow-hidden lg:col-span-6">
                    <span
                      data-rise
                      className="block text-balance font-display text-[clamp(1.6rem,4.4vw,4.25rem)] font-extrabold uppercase leading-[0.92] tracking-tight [font-stretch:72%] transition-transform duration-500 ease-[var(--ease-crayora)] lg:group-hover:translate-x-4"
                    >
                      {p.title}
                    </span>
                  </span>
                  {/* Phones and tablets: a thumbnail on every row. */}
                  <span
                    className="relative row-span-2 w-24 overflow-hidden rounded-xl border border-line bg-surface-2 sm:w-36 lg:hidden"
                    style={{ aspectRatio: `${p.image.width} / ${p.image.height}` }}
                  >
                    <Image src={p.image.src} alt="" fill sizes="144px" className="object-cover" />
                  </span>
                  <span className="col-start-2 overflow-hidden text-sm text-mute transition-colors lg:group-hover:text-white/80 lg:col-span-3 lg:col-start-auto lg:text-base">
                    <span data-rise className="block truncate">
                      {p.type} · {p.location}
                      <span className="lg:hidden"> · {p.year}</span>
                    </span>
                  </span>
                  <span className="hidden items-center justify-end gap-3 overflow-hidden lg:col-span-2 lg:flex">
                    <span data-rise className="chip !py-1 font-mono !text-xs transition-colors group-hover:!border-white/40 group-hover:!bg-white/10 group-hover:!text-white">
                      {c.short} {p.year}
                    </span>
                    <span
                      data-rise
                      className="grid size-11 place-items-center rounded-full border border-line-strong transition-[transform,border-color] duration-500 group-hover:rotate-45 group-hover:border-white/50"
                    >
                      <ArrowUpRight weight="bold" className="size-4" />
                    </span>
                  </span>
                </div>
                {/* Desktop: summary and stack unfold under the hovered row. */}
                <div data-details={p.slug} className="hidden h-0 overflow-hidden lg:block">
                  <div className="grid grid-cols-12 gap-6 pt-5">
                    <p className="col-span-5 col-start-2 text-white/85">{p.summary}</p>
                    <ul className="col-span-6 flex flex-wrap content-start justify-end gap-2">
                      {p.stack.map((s) => (
                        <li key={s} data-chip className="chip !border-white/35 !bg-white/10 !text-white">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TransitionLink>
            </li>
          );
        })}
      </ol>
      <div className="h-px bg-line-strong" aria-hidden="true" />

      {/* Pointer-following preview (desktop only). */}
      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none invisible fixed left-0 top-0 z-30 hidden w-[min(30vw,440px)] opacity-0 lg:block"
      >
        {active && (
          <div
            key={active.slug}
            className="relative overflow-hidden rounded-[var(--radius-panel)] border border-white/70 shadow-[var(--shadow-lift)] animate-[preview-in_0.5s_var(--ease-crayora)]"
            style={{ aspectRatio: `${active.image.width} / ${active.image.height}` }}
          >
            <Image src={active.image.src} alt="" fill sizes="440px" className="object-cover" />
          </div>
        )}
      </div>
    </div>
  );
}
