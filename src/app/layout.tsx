import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Figtree, Mrs_Saint_Delafield, Playfair_Display, Poppins, Source_Code_Pro, Yellowtail } from "next/font/google";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { RouteTransitionProvider } from "@/components/providers/route-transition";
import { Preloader } from "@/components/preloader";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BoneyardSetup } from "@/components/providers/boneyard-setup";
import { ContactDock } from "@/components/widgets/contact-dock";
import { ScrollProgress } from "@/components/widgets/scroll-progress";
import { BottomDock } from "@/components/widgets/bottom-dock";
import { Cursor } from "@/components/ui/cursor";
import { Reveals } from "@/components/providers/reveals";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { sectors } from "@/data/sectors";
import { absoluteUrl, logoShareImage, organizationId } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import "./globals.css";

/*
 * Type system, built from a font-pairing guide (free Google Fonts stand in for its commercial faces):
 * Archivo Condensed ExtraBold headlines, Anton poster type, Yellowtail brush accents,
 * Mrs Saint Delafield signatures, Playfair Display editorial serif, Figtree body,
 * Poppins Italic kickers and Source Code Pro labels.
 * Only the headline and body faces are preloaded; the accents load on demand.
 */
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap", preload: false });
const yellowtail = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--font-yellowtail", display: "swap", preload: false });
const signature = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-signature", display: "swap", preload: false });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap", preload: false });
const poppins = Poppins({ subsets: ["latin"], weight: "500", style: "italic", variable: "--font-poppins", display: "swap", preload: false });
const sourceCode = Source_Code_Pro({ subsets: ["latin"], variable: "--font-source-code", display: "swap", preload: false });
const fontVars = [archivo, figtree, anton, yellowtail, signature, playfair, poppins, sourceCode].map((f) => f.variable).join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Crayora | Website, App & Social Media Agency in India",
    template: "%s | Crayora",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  // Short-tail head terms first, then the long-tail phrases people type when they are ready to hire.
  keywords: [
    "website development company",
    "web design agency",
    "app development company",
    "social media marketing agency",
    "e-commerce website development",
    "custom software development",
    "Next.js development agency",
    "Instagram reels marketing",
    "website development company in India",
    "web design agency in Odisha",
    "website developer in Berhampur Brahmapur",
    "Android and iOS app development company in India",
    "social media marketing agency in Berhampur Odisha",
    "real estate and builder website development",
    "perfume brand e-commerce website design",
    "construction company website design",
    "restaurant website and social media marketing",
    "coaching institute website with online payments",
    "affordable website design for small businesses in India",
    "SEO friendly website development for local businesses",
  ],
  formatDetection: { telephone: true, email: true, address: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Crayora | Website, App & Social Media Agency in India",
    description: site.description,
    locale: "en_IN",
    images: [logoShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crayora | Website, App & Social Media Agency in India",
    description: site.description,
    images: [logoShareImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f2ec",
  colorScheme: "light",
};

// Site-wide entities. Pages reference the organisation by @id instead of repeating it.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": organizationId,
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: absoluteUrl("/brand/crayora-logo.png"), width: 512, height: 512 },
      image: absoluteUrl(logoShareImage.url),
      email: site.email,
      telephone: site.phone.replace(/\s/g, ""),
      description: site.description,
      slogan: site.tagline,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressRegion: site.location.region,
        addressCountry: site.location.countryCode,
      },
      geo: { "@type": "GeoCoordinates", latitude: site.location.geo.lat, longitude: site.location.geo.lng },
      areaServed: ["India", "United Arab Emirates", "United Kingdom", "United States"].map((name) => ({ "@type": "Country", name })),
      founder: { "@type": "Person", name: site.founder.name, sameAs: [site.founder.linkedin] },
      sameAs: site.socials.map((s) => s.href),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        telephone: site.phone.replace(/\s/g, ""),
        availableLanguage: ["English"],
      },
      knowsAbout: [...services.map((s) => s.name), ...sectors.map((s) => `${s.name} websites`)],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": organizationId },
      inLanguage: "en-IN",
    },
  ],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={fontVars} suppressHydrationWarning>
      <head>
        <JsonLd data={jsonLd} />
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="grain">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-ink px-5 py-3 font-semibold text-canvas transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="aurora" aria-hidden="true">
          <span className="a1" />
          <span className="a2" />
          <span className="a3" />
          <span className="a4" />
        </div>
        <BoneyardSetup />
        <SmoothScroll>
          <RouteTransitionProvider>
            <Preloader />
            <SiteHeader />
            <main id="main" className="relative z-[1]">
              {children}
            </main>
            <SiteFooter />
            <ContactDock />
            <ScrollProgress />
            <BottomDock />
            <Reveals />
          </RouteTransitionProvider>
          <Cursor />
        </SmoothScroll>
      </body>
    </html>
  );
}
