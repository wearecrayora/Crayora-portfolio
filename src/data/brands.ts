import { projects } from "./projects";
import { instagramUrl, socialAccounts } from "./social";

/**
 * Client logos for the "brands we've worked with" marquee. Website logos were
 * taken from each live site's header (or its app icon) and Instagram ones are the
 * accounts' profile pictures; all live in public/brands. Light logos sit on a dark
 * tile. Clients without a reachable logo render as a typographic wordmark.
 */
export type Brand = {
  name: string;
  href: string;
  external: boolean;
  logo?: string;
  tone: "light" | "dark";
  /** Square badge-style logos that read best in a circle. */
  round?: boolean;
};

type LogoInfo = { file: string; tone?: "light" | "dark"; round?: boolean };

// Keyed by project slug. Missing slugs (site offline at the time) fall back to a wordmark.
const webLogos: Record<string, LogoInfo> = {
  "madhaav-aesthetic": { file: "web-madhaav-aesthetic.webp" },
  mayur: { file: "web-mayur.webp" },
  "cray-salon": { file: "web-cray-salon.webp" },
  "samantroy-academy": { file: "web-samantroy-academy.webp" },
  ssbwings: { file: "web-ssbwings.webp", tone: "dark" },
  "bcr-traders": { file: "web-bcr-traders.webp" },
  "packmax-india": { file: "web-packmax-india.webp" },
  "reveil-fragrance": { file: "web-reveil-fragrance.webp", tone: "dark" },
  "edusaarthi-india": { file: "web-edusaarthi-india.webp" },
  "peckers-chicken": { file: "web-peckers-chicken.svg", tone: "dark" },
  coasis: { file: "web-coasis.webp", round: true },
  "vigro-it": { file: "web-vigro-it.webp" },
  "hayat-interiors": { file: "web-hayat-interiors.webp" },
  "lemon-studio-dxb": { file: "web-lemon-studio-dxb.webp", tone: "dark" },
  "vyra-herbals": { file: "web-vyra-herbals.webp" },
  clienter: { file: "web-clienter.webp" },
  "homestead-community": { file: "web-homestead-community.webp" },
  "orion-constructions": { file: "web-orion-constructions.webp" },
  "roxy-global": { file: "web-roxy-global.webp" },
  "job-launch-uk": { file: "web-job-launch-uk.webp", tone: "dark" },
  dealsofagro: { file: "web-dealsofagro.webp" },
  "u-rise": { file: "web-u-rise.webp" },
  "renova-pharmaceuticals": { file: "web-renova-pharmaceuticals.webp" },
};

export const webBrands: Brand[] = projects.map((p) => {
  const logo = webLogos[p.slug];
  return {
    name: p.title,
    href: `/work/${p.slug}`,
    external: false,
    logo: logo && `/brands/${logo.file}`,
    tone: logo?.tone ?? "light",
    round: logo?.round,
  };
});

export const socialBrands: Brand[] = socialAccounts.map((a) => ({
  name: a.name,
  href: instagramUrl(a.handle),
  external: true,
  logo: `/brands/ig-${a.handle}.webp`,
  tone: "light",
  round: true,
}));
