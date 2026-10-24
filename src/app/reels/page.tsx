import { instagramUrl, reelUrl, socialAccounts, topReels } from "@/data/social";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { ReelsWall } from "@/components/home/reels-wall";
import { AccountsSection, TrendingSection } from "@/components/social/social-showcase";
import { CtaBlock } from "@/components/home/cta-block";

export const metadata = pageMetadata({
  title: "Instagram Reels We Made: Top 10 From Our Clients",
  description:
    "Standout Instagram reels from brands Crayora runs social media for, including an automobile dealership, a saree store, restaurants and a food creator in Odisha, plus the reel formats trending in every niche.",
  path: "/reels",
  keywords: [
    "Instagram reels agency",
    "reels editing services",
    "reels marketing for local business",
    "Instagram reels agency in Berhampur Odisha",
    "restaurant reels and food content creation",
    "short-form video content for brands in India",
    "trending reel ideas for business",
  ],
});

export default function ReelsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Top reels by Crayora",
          url: absoluteUrl("/reels"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: topReels.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: reelUrl(r.code), name: r.caption })),
          },
          about: socialAccounts.map((a) => ({ "@type": "Organization", name: a.name, sameAs: instagramUrl(a.handle) })),
        }}
      />
      <div className="shell pt-32 md:pt-40">
        <PageHero
          word="Reels"
          script="our"
          breadcrumbs={[["Home", "/"], ["Reels", "/reels"]]}
          label={`/ Top ${topReels.length}`}
          intro="Short-form video we plan, shoot, edit and post for the brands we run. Ranked by how hard each reel performed, best first."
        />
      </div>
      <ReelsWall />
      <AccountsSection />
      <TrendingSection />
      <CtaBlock />
    </>
  );
}
