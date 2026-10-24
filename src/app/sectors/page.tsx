import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { sectorImage, sectors, type Sector } from "@/data/sectors";
import { projects } from "@/data/projects";
import { instagramUrl, socialAccounts } from "@/data/social";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { TransitionLink } from "@/components/ui/transition-link";
import { Sectors } from "@/components/home/sectors";
import { sectorIcons } from "@/lib/sector-icons";
import { CtaBlock } from "@/components/home/cta-block";

export const metadata = pageMetadata({
  title: "Industries We Build Websites, Apps & Reels For",
  description:
    "Websites, apps and social media for real estate, builders, construction companies, perfume brands, e-commerce stores, restaurants, hotels, coaching institutes, clinics and 15 more sectors.",
  path: "/sectors",
  keywords: [
    "real estate website development",
    "builder website design",
    "construction company website",
    "perfume brand website",
    "e-commerce website development",
    "restaurant website design",
    "hotel website development",
    "coaching institute website",
    "clinic website design",
    "website design for automobile dealers",
    "industry-specific website development company in India",
    "website and social media marketing for local businesses in Odisha",
  ],
});

/** The real client behind a sector's proof line: a case study, an Instagram account we run, or nothing. */
function proofLink(s: Sector): { href: string; external: boolean } | null {
  if (!s.proof) return null;
  const project = projects.find((p) => p.title.startsWith(s.proof!));
  if (project) return { href: `/work/${project.slug}`, external: false };
  const account = socialAccounts.find((a) => a.name === s.proof);
  if (account) return { href: instagramUrl(account.handle), external: true };
  return null;
}

export default function SectorsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Industries Crayora builds for",
          url: absoluteUrl("/sectors"),
          itemListElement: sectors.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: `Websites and social media for ${s.name.toLowerCase()}`,
              description: s.line,
              provider: { "@id": organizationId },
            },
          })),
        }}
      />

      <div className="shell pt-32 md:pt-40">
        <PageHero
          word="Sectors"
          script="every"
          breadcrumbs={[["Home", "/"], ["Sectors", "/sectors"]]}
          label={`/ ${sectors.length} industries`}
          intro={
            <>
              Real estate, builders, perfume brands, construction firms, e-commerce stores and {sectors.length - 5} more. Every site,
              app and reel is shaped around how that kind of business actually sells.
            </>
          }
        />
      </div>

      <Sectors heading={false} />

      <section className="shell pb-24 md:pb-32" aria-label="All sectors">
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s, i) => {
            const Glyph = sectorIcons[s.icon];
            const proof = proofLink(s);
            return (
              <li key={s.name} className="flex flex-col gap-5">
                <div className="fx-clip relative aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface-2 shadow-[var(--shadow-card)]">
                  <Image src={sectorImage(s)} alt={s.photo} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute left-4 top-4 grid size-12 place-items-center rounded-full bg-white/85 text-indigo shadow-[var(--shadow-card)]">
                    <Glyph weight="duotone" className="size-6" />
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-xs text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                {/* The rise sits on the text only: a transformed parent would skew the photo's clip-reveal trigger. */}
                <div className="fx-up">
                  <h2 className="font-display text-3xl font-extrabold uppercase leading-none [font-stretch:72%]">{s.name}</h2>
                  <p className="mt-3 max-w-[40ch] text-mute">{s.line}</p>
                  {proof && (
                    <TransitionLink
                      href={proof.href}
                      target={proof.external ? "_blank" : undefined}
                      rel={proof.external ? "noopener noreferrer" : undefined}
                      className="group mt-2 inline-flex items-center gap-2 py-2 text-sm font-semibold text-indigo-hi"
                    >
                      <span className="link-underline">See our work for {s.proof}</span>
                      <ArrowUpRight weight="bold" className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                    </TransitionLink>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <CtaBlock />
    </>
  );
}
