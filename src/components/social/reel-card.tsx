"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, InstagramLogo, Play } from "@phosphor-icons/react";
import { accountByHandle, reelStat, reelUrl, type Reel } from "@/data/social";
import { cn } from "@/lib/cn";

type Props = { reel: Reel; rank?: number; className?: string };

/**
 * One reel in a glass frame. Instagram's official embed is only mounted when the
 * card comes near the viewport (ten iframes up front would sink the page), and
 * the frame resizes to the height the embed reports through postMessage. Reels
 * whose account has switched embedding off get a poster that opens Instagram.
 *
 * A cross-origin iframe swallows wheel events, so the page could not be scrolled
 * with the pointer over a reel. A transparent shield covers the embed until the
 * visitor clicks or taps to play; leaving the card (or scrolling it out of view)
 * puts the shield back.
 */
export function ReelCard({ reel, rank, className }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [height, setHeight] = useState<number | null>(null);
  const [active, setActive] = useState(false);
  const account = accountByHandle(reel.handle);
  const embeddable = reel.embed !== false;

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !embeddable) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    // Re-arm the scroll shield once the card has left the screen.
    const away = new IntersectionObserver(([entry]) => !entry.isIntersecting && setActive(false));
    away.observe(el);
    return () => {
      io.disconnect();
      away.disconnect();
    };
  }, [embeddable]);

  // Instagram's embed posts {"type":"MEASURE","details":{"height":n}} to its parent.
  useEffect(() => {
    if (!near) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://www.instagram.com" || e.source !== iframe.current?.contentWindow) return;
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (data?.type === "MEASURE" && data.details?.height) setHeight(Number(data.details.height));
      } catch {
        // Not an embed message.
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [near]);

  return (
    <article
      data-reel
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive(false)}
      className={cn("glass flex flex-col gap-3 rounded-[var(--radius-panel)] p-3", className)}
    >
      <header className="flex items-center justify-between gap-3 px-1 pt-1">
        <div className="flex min-w-0 items-center gap-2.5">
          {rank !== undefined && (
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-indigo font-mono text-xs font-semibold text-white">
              {String(rank).padStart(2, "0")}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{account?.name ?? reel.handle}</p>
            <p className="truncate text-xs text-mute">{account?.niche}</p>
          </div>
        </div>
        <span className="chip shrink-0 !px-2.5 !py-1 font-mono !text-[0.7rem] !text-ink">{reelStat(reel)}</span>
      </header>

      <div
        ref={frame}
        className="@container relative overflow-hidden rounded-[1.1rem] border border-line bg-surface-2"
        style={height ? { height } : undefined}
      >
        {/* Placeholder sized like the embed until it reports its real height. */}
        <div className={cn("h-[calc(100cqw*16/9+120px)]", height && "hidden")} aria-hidden="true" />
        {!embeddable && (
          <a
            href={reelUrl(reel.code)}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Watch"
            className="group/poster absolute inset-0 flex flex-col justify-between bg-[linear-gradient(160deg,#2c22c9_0%,#7a3cff_45%,#c13584_80%,#f7b24a_120%)] p-6 text-white"
          >
            <InstagramLogo weight="bold" className="size-7" />
            <span className="grid size-16 place-items-center self-center rounded-full bg-white/20 backdrop-blur-md transition-transform duration-500 group-hover/poster:scale-110">
              <Play weight="fill" className="size-7" />
            </span>
            <span>
              <span className="block font-display text-xl font-bold leading-snug tracking-tight">{reel.caption}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-white/85">
                Watch on Instagram <ArrowUpRight weight="bold" className="size-3.5" />
              </span>
            </span>
          </a>
        )}
        {embeddable && !loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <InstagramLogo weight="duotone" className="size-10 animate-pulse text-indigo" />
            <p className="max-w-[24ch] text-sm text-mute">{reel.caption}</p>
          </div>
        )}
        {near && (
          <iframe
            ref={iframe}
            src={`https://www.instagram.com/reel/${reel.code}/embed/`}
            title={`${account?.name ?? reel.handle} reel on Instagram`}
            loading="lazy"
            scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            onLoad={() => setLoaded(true)}
            className={cn("absolute inset-0 h-full w-full border-0 transition-opacity duration-700", loaded ? "opacity-100" : "opacity-0")}
          />
        )}
        {embeddable && loaded && !active && (
          <button
            type="button"
            onClick={() => setActive(true)}
            data-cursor="Play"
            aria-label={`Play ${account?.name ?? reel.handle} reel`}
            className="group/shield absolute inset-0 z-[1] grid cursor-pointer place-items-center"
          >
            <span className="flex translate-y-2 items-center gap-2 rounded-full bg-ink/80 px-4 py-2 text-sm font-semibold text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover/shield:translate-y-0 group-hover/shield:opacity-100 group-focus-visible/shield:translate-y-0 group-focus-visible/shield:opacity-100">
              <Play weight="fill" className="size-4" />
              Tap to play
            </span>
          </button>
        )}
      </div>

      <a
        href={reelUrl(reel.code)}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-3 px-1 pb-1 text-sm text-mute transition-colors hover:text-ink"
      >
        <span className="line-clamp-1">@{reel.handle}</span>
        <span className="flex shrink-0 items-center gap-1 font-medium text-ink">
          Watch <ArrowUpRight weight="bold" className="size-3.5 transition-transform duration-500 group-hover:rotate-45" />
        </span>
      </a>
    </article>
  );
}
