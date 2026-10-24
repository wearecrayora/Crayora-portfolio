import Image from "next/image";
import { socialBrands, webBrands, type Brand } from "@/data/brands";
import { socialAccounts } from "@/data/social";
import { SplitReveal } from "@/components/ui/split-reveal";
import { TransitionLink } from "@/components/ui/transition-link";
import { cn } from "@/lib/cn";

const fadeEdges = "[mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)]";

function LogoTile({ brand, hidden }: { brand: Brand; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden || undefined} className="shrink-0 pr-4">
      <TransitionLink
        href={brand.href}
        target={brand.external ? "_blank" : undefined}
        rel={brand.external ? "noopener noreferrer" : undefined}
        tabIndex={hidden ? -1 : undefined}
        title={brand.name}
        data-cursor="View"
        className={cn(
          "group grid h-24 w-44 place-items-center rounded-2xl border p-4 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-crayora)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] md:h-28 md:w-52",
          brand.tone === "dark" ? "border-white/10 bg-ink" : "border-white/80 bg-white/85",
        )}
      >
        {brand.logo ? (
          <span className={cn("relative block", brand.round ? "size-16 overflow-hidden rounded-full md:size-20" : "h-full w-full")}>
            <Image src={brand.logo} alt={`${brand.name} logo`} fill sizes="208px" className={brand.round ? "object-cover" : "object-contain"} />
          </span>
        ) : (
          // No reachable logo: set the name as a wordmark in the headline face.
          <span className="text-center font-display text-xl font-extrabold uppercase leading-none text-ink [font-stretch:72%]">{brand.name}</span>
        )}
      </TransitionLink>
    </li>
  );
}

function SocialPill({ brand, niche, hidden }: { brand: Brand; niche: string; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden || undefined} className="shrink-0 pr-4">
      <a
        href={brand.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        data-cursor="Follow"
        className="glass-strong flex items-center gap-3 rounded-full py-2 pl-2 pr-6 transition-transform duration-500 ease-[var(--ease-crayora)] hover:-translate-y-1"
      >
        <span className="relative size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-white">
          <Image src={brand.logo!} alt={`${brand.name} logo`} fill sizes="56px" className="object-cover" />
        </span>
        <span className="flex flex-col">
          <span className="font-display text-lg font-extrabold uppercase leading-none [font-stretch:72%]">{brand.name}</span>
          <span className="mt-1 text-xs text-mute">{niche}</span>
        </span>
      </a>
    </li>
  );
}

/**
 * "Brands we've worked with": every website client's logo on one row and the
 * Instagram brands (a selection of the accounts we run) on a second row running the other way. Pure CSS
 * marquees (they pause on hover) with faded edges.
 */
export function BrandMarquee() {
  const niche = (name: string) => socialAccounts.find((a) => a.name === name)?.niche ?? "";
  // A handful of accounts can't span a wide screen; repeat them before looping.
  const socialRow = [...socialBrands, ...socialBrands, ...socialBrands];

  return (
    <section className="overflow-x-clip py-16 md:py-24" aria-labelledby="brands-title">
      <div className="shell flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="fx-up mono-label">/ Brands we&apos;ve worked with</p>
          <SplitReveal id="brands-title" className="display-md mt-4">
            Brands that <span className="text-script">trust</span> us
          </SplitReveal>
        </div>
        <p className="fx-up max-w-[40ch] text-mute">
          A few of the brands behind our websites, apps and social feeds, across India, the UAE, the UK and the USA.
        </p>
      </div>

      <div className="marquee-pause mt-10 flex flex-col gap-4 md:mt-14">
        <div className={cn("overflow-hidden py-2", fadeEdges)}>
          <ul className="marquee-track flex w-max [--marquee-speed:70s]">
            {webBrands.map((b) => <LogoTile key={b.href} brand={b} />)}
            {webBrands.map((b) => <LogoTile key={`${b.href}-loop`} brand={b} hidden />)}
          </ul>
        </div>
        <div className={cn("overflow-hidden py-2", fadeEdges)}>
          <ul className="marquee-track is-reverse flex w-max [--marquee-speed:45s]">
            {socialRow.map((b, i) => <SocialPill key={`${b.href}-${i}`} brand={b} niche={niche(b.name)} hidden={i >= socialBrands.length} />)}
            {socialRow.map((b, i) => <SocialPill key={`${b.href}-loop-${i}`} brand={b} niche={niche(b.name)} hidden />)}
          </ul>
        </div>
      </div>
    </section>
  );
}
