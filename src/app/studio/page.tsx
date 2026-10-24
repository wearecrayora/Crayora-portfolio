import { site } from "@/data/site";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Studio } from "@/components/home/studio";
import { Marquee } from "@/components/home/marquee";
import { WorldWork } from "@/components/home/world-work";
import { CtaBlock } from "@/components/home/cta-block";

export const metadata = pageMetadata({
  title: "About the Studio: Web, App & Social Media Team in Odisha",
  description: `Crayora is a design and engineering studio in ${site.location.city}, ${site.location.region}, led by ${site.founder.name}. We build websites, apps and software and run social media for clients in four countries.`,
  path: "/studio",
  keywords: [
    "about Crayora",
    "web development studio in Odisha",
    "digital agency in Berhampur",
    "web design studio India",
    "full stack developer and designer in Odisha",
    "website and app development team for small businesses",
  ],
});

export default function StudioPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Crayora",
          url: absoluteUrl("/studio"),
          about: { "@id": organizationId },
        }}
      />
      <div className="shell pt-32 md:pt-40">
        <PageHero
          word="Studio"
          script="the"
          breadcrumbs={[["Home", "/"], ["Studio", "/studio"]]}
          label={`/ ${site.location.city}, ${site.location.region}`}
          intro="A small team that plans, designs, builds and markets digital products, from the first sketch to launch day and every post after it."
        />
      </div>
      <Studio />
      <Marquee />
      <WorldWork />
      <CtaBlock />
    </>
  );
}
