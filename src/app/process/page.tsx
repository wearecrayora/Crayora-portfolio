import { processFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Process } from "@/components/home/process";
import { ProcessStair } from "@/components/services/process-stair";
import { SplitReveal } from "@/components/ui/split-reveal";
import { Faq } from "@/components/seo/faq";
import { CtaBlock } from "@/components/home/cta-block";

export const metadata = pageMetadata({
  title: "Our Process: How a Website or App Project Runs",
  description:
    "How Crayora runs a project: discover, design, build and launch, with a fixed plan, weekly staging links and support after launch. Timelines, progress and support explained.",
  path: "/process",
  keywords: [
    "website development process",
    "web design process steps",
    "app development process",
    "how long does it take to build a website",
    "website development timeline in India",
    "agile web development with weekly staging links",
  ],
});

export default function ProcessPage() {
  return (
    <>
      <div className="shell pt-32 md:pt-40">
        <PageHero
          word="Process"
          script="how"
          breadcrumbs={[["Home", "/"], ["Process", "/process"]]}
          label="/ Four stages"
          intro="A fixed plan before any work starts, live progress every week and a launch you can count on. Here is exactly how a project moves."
        />
      </div>
      <ProcessStair />
      <Process />
      <section className="shell pb-24 md:pb-32" aria-labelledby="faq-title">
        <p className="fx-up mono-label">/ FAQ</p>
        <SplitReveal id="faq-title" className="display-md mt-6 max-w-[16ch]">
          Process, <span className="text-script">explained</span>
        </SplitReveal>
        <div className="fx-up mt-12">
          <Faq items={processFaqs} />
        </div>
      </section>
      <CtaBlock />
    </>
  );
}
