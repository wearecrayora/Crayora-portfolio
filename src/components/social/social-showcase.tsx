import { ArrowUpRight, InstagramLogo, TrendUp } from "@phosphor-icons/react/dist/ssr";
import { instagramUrl, socialAccounts, topReels, trendingFormats } from "@/data/social";
import { SplitReveal } from "@/components/ui/split-reveal";
import { ReelCard } from "./reel-card";

/** Social media service page: a selection of the accounts we run, standout reels, and what is trending per niche. */
export function SocialShowcase() {
  return (
    <>
      <AccountsSection />
      <TopReelsSection />
      <TrendingSection />
    </>
  );
}

export function AccountsSection() {
  return (
    <section className="shell py-24 md:py-32" aria-labelledby="accounts-title">
      <p className="fx-up mono-label">/ Some of the accounts we run</p>
      <SplitReveal id="accounts-title" className="display-md mt-6 max-w-[18ch]">
        Real brands. <span className="text-outline">Every post,</span> handled.
      </SplitReveal>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {socialAccounts.map((a) => (
          <li key={a.handle} className="fx-up">
            <a
              href={instagramUrl(a.handle)}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Follow"
              className="tilt glass group flex h-full flex-col gap-5 rounded-[var(--radius-panel)] p-6 transition-colors duration-500 hover:border-indigo"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full bg-[linear-gradient(135deg,#4b3fff,#c13584_60%,#f7b24a)] text-white">
                  <InstagramLogo weight="bold" className="size-5" />
                </span>
                <ArrowUpRight weight="bold" className="size-4 text-mute transition-transform duration-500 group-hover:rotate-45 group-hover:text-ink" />
              </div>
              <div>
                <p className="mono-label !text-[0.7rem] text-indigo-hi">{a.niche}</p>
                <h3 className="mt-2 font-display text-xl font-bold tracking-tight">{a.name}</h3>
                <p className="mt-1 text-sm text-mute">@{a.handle}</p>
              </div>
              <p className="text-sm leading-relaxed text-mute">{a.blurb}</p>
              <p className="mt-auto text-xs text-dim">{a.location}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TopReelsSection() {
  return (
    <section className="py-24 md:py-32" aria-labelledby="top-reels-title">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="fx-up mono-label">/ Top 10 reels</p>
            <SplitReveal id="top-reels-title" className="display-md mt-6 max-w-[16ch]">
              Our best-performing reels
            </SplitReveal>
          </div>
          <p className="fx-up max-w-[40ch] text-mute">
            Standout reels from a few of the brands we run, ranked by engagement. Tap any reel to watch it here, or open it on
            Instagram.
          </p>
        </div>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {topReels.map((r, i) => (
            <li key={r.code} className="fx-up">
              <ReelCard reel={r} rank={i + 1} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function TrendingSection() {
  return (
    <section className="shell py-24 md:py-32" aria-labelledby="trending-title">
      <p className="fx-up mono-label">/ Trending now</p>
      <SplitReveal id="trending-title" className="display-md mt-6 max-w-[18ch]">
        What is trending in <span className="text-script">your niche</span>
      </SplitReveal>
      <p className="fx-up mt-6 max-w-[56ch] text-lg text-mute">
        The short-form formats pulling the most attention for businesses right now. We plan, shoot and edit these for you,
        adapted to your brand.
      </p>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trendingFormats.map((t, i) => (
          <li key={t.niche} className="fx-up">
            <div className="tilt glass relative flex h-full flex-col gap-5 overflow-hidden rounded-[var(--radius-panel)] p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex items-center gap-1.5 rounded-full bg-indigo/10 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-indigo-hi">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-indigo opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-indigo" />
                  </span>
                  Trending
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight">{t.niche}</h3>
              <ul className="flex flex-col gap-2.5">
                {t.formats.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-mute">
                    <TrendUp weight="bold" className="mt-1 size-4 shrink-0 text-indigo" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
