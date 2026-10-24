"use client";

import { useEffect, useState } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Drives Lenis from GSAP's ticker so ScrollTrigger and Lenis share a single
 * animation frame. ReactLenis creates its instance in an effect after the first
 * render, so this waits for the instance via useLenis() instead of reading it
 * once on mount (which left Lenis with no frame loop: the wheel did nothing).
 */
function LenisGsapBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);
    return () => {
      gsap.ticker.remove(raf);
      lenis.off("scroll", ScrollTrigger.update);
    };
  }, [lenis]);

  return null;
}

/**
 * ScrollTrigger measures start/end positions once, when each trigger is created,
 * but the page keeps growing after that: streamed route content, late web fonts,
 * images and Instagram embeds all push sections down, so animations fired at the
 * wrong scroll position. Re-measure (debounced) whenever the document height
 * actually changes. Heights set by the refresh itself (pin spacers) are recorded
 * as the new baseline so a refresh never triggers another.
 */
function ScrollRefresh() {
  useEffect(() => {
    let last = document.documentElement.scrollHeight;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    const onResize = () => {
      const h = document.documentElement.scrollHeight;
      if (Math.abs(h - last) < 2) return;
      last = h;
      schedule();
    };
    const onRefresh = () => {
      last = document.documentElement.scrollHeight;
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    ScrollTrigger.addEventListener("refresh", onRefresh);
    // A font swap can reflow text without changing the total height much; always re-measure.
    document.fonts?.addEventListener("loadingdone", schedule);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      document.fonts?.removeEventListener("loadingdone", schedule);
    };
  }, []);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  // Options only feed the client-side Lenis constructor, so reading matchMedia here is safe.
  // Reduced motion keeps Lenis (for programmatic scrolls) but lets the wheel scroll natively.
  const [options] = useState(() => ({
    autoRaf: false,
    lerp: 0.1,
    wheelMultiplier: 1,
    smoothWheel: typeof window === "undefined" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  }));

  return (
    <ReactLenis root options={options}>
      <LenisGsapBridge />
      <ScrollRefresh />
      {children}
    </ReactLenis>
  );
}
