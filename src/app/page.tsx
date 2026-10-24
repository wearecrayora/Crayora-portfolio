import type { Metadata } from "next";
import { logoShareImage } from "@/lib/seo";
import { site } from "@/data/site";
import { homeFaqs } from "@/data/faqs";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { BrandMarquee } from "@/components/home/brand-marquee";
import { Studio } from "@/components/home/studio";
import { ServicesStack } from "@/components/home/services-stack";
import { Sectors } from "@/components/home/sectors";
import { FeaturedWork } from "@/components/home/featured-work";
import { ReelsWall } from "@/components/home/reels-wall";
import { WorldWork } from "@/components/home/world-work";
import { Process } from "@/components/home/process";
import { CtaBlock } from "@/components/home/cta-block";
import { SplitReveal } from "@/components/ui/split-reveal";
import { Faq } from "@/components/seo/faq";

const homeTitle = "Crayora | Website, App & Social Media Agency in India";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: site.description,
  keywords: [
    "website development company in India",
    "web design agency in Odisha",
    "website development company in Berhampur",
    "social media marketing agency in Odisha",
    "real estate website development",
    "builder and developer website design",
    "construction company website design",
    "perfume brand website development",
    "e-commerce website development for small business",
    "restaurant website and Instagram marketing",
    "coaching institute website development",
    "best website design company for local businesses in Odisha",
    "affordable custom website and app development in India",
    "Instagram reels marketing agency for restaurants in Berhampur",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Crayora",
    locale: "en_IN",
    title: homeTitle,
    description: site.description,
    images: [logoShareImage],
  },
  twitter: { card: "summary_large_image", title: homeTitle, description: site.description, images: [logoShareImage.url] },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <BrandMarquee />
      <Studio />
      <ServicesStack />
      <Sectors />
      <FeaturedWork />
      <ReelsWall />
      <WorldWork />
      <Process />
      <section className="shell pb-24 md:pb-32" aria-labelledby="faq-title">
        <p className="fx-up mono-label">/ FAQ</p>
        <SplitReveal id="faq-title" className="display-md mt-6 max-w-[16ch]">
          Questions, <span className="text-script">answered</span>
        </SplitReveal>
        <div className="fx-up mt-12">
          <Faq items={homeFaqs} />
        </div>
      </section>
      <CtaBlock />
    </>
  );
}
