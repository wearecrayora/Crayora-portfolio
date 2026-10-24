"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { DotsNine, FilmSlate, House, SquaresFour, Stack, X, type Icon } from "@phosphor-icons/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/intro";
import { setMenuOpen, useMenuOpen } from "@/lib/menu";
import { TransitionLink } from "@/components/ui/transition-link";
import { cn } from "@/lib/cn";

const items: { label: string; href: string; icon: Icon }[] = [
  { label: "Home", href: "/", icon: House },
  { label: "Work", href: "/work", icon: SquaresFour },
  { label: "Services", href: "/services", icon: Stack },
  { label: "Reels", href: "/reels", icon: FilmSlate },
];

const isActive = (href: string, pathname: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

/**
 * Phone navigation: a glass dock pinned to the bottom of the screen, in thumb
 * reach. An indigo bubble glides to the current page; the last button opens the
 * full menu (every other page) and turns into its close button. Tablets and up
 * use the header instead.
 */
export function BottomDock() {
  const root = useRef<HTMLElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  const menuOpen = useMenuOpen();
  const activeIndex = menuOpen ? items.length : items.findIndex((i) => isActive(i.href, pathname));

  useGSAP(
    () => {
      gsap.set(root.current, { yPercent: 160 });
      return onIntroDone(() => gsap.to(root.current, { yPercent: 0, duration: 1, delay: 0.6, ease: "back.out(1.4)" }));
    },
    { scope: root },
  );

  // Glide the bubble to the active button (or hide it on pages without one, e.g. /contact).
  useEffect(() => {
    const el = root.current;
    const b = bubble.current;
    if (!el || !b) return;
    const place = (duration: number) => {
      const target = el.querySelectorAll<HTMLElement>("[data-dock-btn]")[activeIndex];
      if (!target) {
        gsap.to(b, { scale: 0, autoAlpha: 0, duration: 0.3 });
        return;
      }
      gsap.to(b, { x: target.offsetLeft, width: target.offsetWidth, scale: 1, autoAlpha: 1, duration, ease: "back.out(1.5)" });
    };
    place(0.6);
    // Buttons share the width equally, so a rotation or resize moves them.
    const onResize = () => place(0);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex]);

  const btn = "relative z-[1] flex flex-1 flex-col items-center justify-center gap-1 rounded-full py-2 text-[0.72rem] font-semibold transition-colors duration-300 active:scale-95";

  return (
    <nav
      ref={root}
      aria-label="Quick navigation"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 md:hidden"
    >
      <div className="glass-strong relative flex items-stretch rounded-full p-1.5 shadow-[0_20px_50px_-18px_rgb(44_34_201/0.55)]">
        <span
          ref={bubble}
          aria-hidden="true"
          className="invisible absolute bottom-1.5 left-0 top-1.5 w-0 rounded-full bg-indigo opacity-0 shadow-[0_10px_24px_-10px_rgb(75_63_255/0.9)]"
        />
        {items.map(({ label, href, icon: Glyph }, i) => {
          const active = i === activeIndex;
          return (
            <TransitionLink
              key={href}
              href={href}
              data-dock-btn
              aria-current={active ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={cn(btn, active ? "text-white" : "text-mute")}
            >
              <Glyph weight={active ? "fill" : "regular"} className="size-5" />
              {label}
            </TransitionLink>
          );
        })}
        <button
          type="button"
          data-dock-btn
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className={cn(btn, menuOpen ? "text-white" : "text-mute")}
        >
          {menuOpen ? <X weight="bold" className="size-5" /> : <DotsNine weight="bold" className="size-5" />}
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>
    </nav>
  );
}
