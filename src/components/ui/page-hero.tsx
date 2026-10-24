import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { GiantWord } from "@/components/ui/giant-word";

type Props = {
  /** Poster word, set in Anton across the full column. */
  word: string;
  /** Brush-script word laid over the poster word's first letter. */
  script: string;
  intro: React.ReactNode;
  label: string;
  breadcrumbs: [string, string][];
};

/**
 * Shared page header: breadcrumbs, a screen-wide poster word with a script accent
 * over it (the "Font Pairing Guide" look), then an intro line and a mono label.
 */
export function PageHero({ word, script, intro, label, breadcrumbs }: Props) {
  // Anton capitals average ~0.88em including the justify gaps; this keeps any word on one line.
  const size = `min(25rem, ${(114 / word.length).toFixed(2)}cqw)`;
  return (
    <header>
      <Breadcrumbs items={breadcrumbs} />
      <div className="@container relative mt-10">
        <GiantWord word={word} className="text-ink" style={{ fontSize: size }} />
        <span
          aria-hidden="true"
          className="fx-fade pointer-events-none absolute left-[2%] top-[-6%] -rotate-[8deg] font-script text-[min(9rem,11cqw)] leading-none text-indigo"
        >
          {script}
        </span>
      </div>
      <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="fx-up max-w-[52ch] text-lg text-mute md:text-xl">{intro}</p>
        <p className="fx-up mono-label">{label}</p>
      </div>
    </header>
  );
}
