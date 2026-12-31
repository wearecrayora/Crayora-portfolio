import { WorkArchive } from "@/components/work/work-archive";
import { PageHero } from "@/components/ui/page-hero";
import { projects } from "@/data/projects";
import { countries } from "@/data/countries";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata = pageMetadata({
  title: "Our Work: Website & E-commerce Projects Portfolio",
  description:
    "Every Crayora project, line by line: websites, e-commerce stores and web platforms built for clients in India, the UAE, the UK and the USA, with a live link to each.",
  path: "/work",
  keywords: [
    "web design portfolio India",
    "website development case studies",
    "e-commerce website examples",
    "Next.js website portfolio",
    "website design agency portfolio Odisha",
    "websites built for clinics, real estate, restaurants, perfume and coaching brands",
  ],
});

const countryCount = countries.filter((c) => c.code !== "global").length;

export default function WorkPage() {
  return (
    <div className="shell pb-32 pt-32 md:pb-44 md:pt-40">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Crayora work",
          url: absoluteUrl("/work"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.title,
              url: absoluteUrl(`/work/${p.slug}`),
            })),
          },
        }}
      />
      <PageHero
        word="Work"
        script="our"
        breadcrumbs={[["Home", "/"], ["Work", "/work"]]}
        label={`/ Archive ${new Date().getFullYear()}`}
        intro={
          <>
            All {projects.length} projects across {countryCount} countries, one line each. Filter by where the client is, or open
            any row for the full case study.
          </>
        }
      />

      <div className="mt-16 md:mt-24">
        <WorkArchive />
      </div>
    </div>
  );
}
