import Image from "next/image";
import {
  CalendarCheck,
  Camera,
  ChartLineUp,
  ChatsCircle,
  Heart,
  PenNib,
  FilmSlate,
  Hash,
} from "@phosphor-icons/react/dist/ssr";
import { projectBySlug, projectNoun } from "@/data/projects";
import { Sparkle } from "@/components/brand/logo";
import type { ServiceKey } from "@/data/services";

function Shot({ slug, className, sizes }: { slug: string; className?: string; sizes: string }) {
  const p = projectBySlug(slug)!;
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface-2 shadow-[var(--shadow-lift)] ${className ?? ""}`}>
      <div className="flex h-6 items-center gap-1.5 border-b border-line bg-surface px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
      </div>
      <Image src={p.image.src} alt={`${p.title} ${projectNoun(p)}`} width={p.image.width} height={p.image.height} sizes={sizes} className="h-auto w-full" />
    </div>
  );
}

function WebVisual() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-xl" data-visual>
      <Shot slug="lemon-studio-dxb" sizes="(min-width: 768px) 30vw, 70vw" className="absolute left-0 top-[4%] w-[72%] -rotate-6" />
      <Shot slug="hayat-interiors" sizes="(min-width: 768px) 30vw, 70vw" className="absolute right-0 top-[20%] w-[72%] rotate-3" />
      <Shot slug="reveil-fragrance" sizes="(min-width: 768px) 32vw, 75vw" className="absolute bottom-0 left-[12%] w-[76%] -rotate-1" />
    </div>
  );
}

function AppsVisual() {
  const orbit = [
    { name: "Flutter", file: "flutter" },
    { name: "Dart", file: "dart" },
    { name: "React", file: "react" },
    { name: "Firebase", file: "firebase" },
    { name: "Android", file: "android" },
    { name: "Node.js", file: "nodedotjs" },
  ];
  return (
    <div className="relative mx-auto grid aspect-square w-full max-w-md place-items-center" data-visual>
      <div className="absolute inset-[6%] rounded-full border border-dashed border-indigo-deep/40" aria-hidden="true" />
      <div className="absolute inset-[6%] animate-[spin_40s_linear_infinite]" aria-hidden="true">
        {orbit.map((logo, i) => {
          const angle = (i / orbit.length) * Math.PI * 2;
          return (
            <span
              key={logo.file}
              className="absolute grid size-12 place-items-center rounded-full border border-white/20 bg-indigo-deep shadow-[var(--shadow-card)] md:size-14"
              // Rounded so server and client render identical style strings.
              style={{ left: `${(50 + Math.cos(angle) * 50).toFixed(3)}%`, top: `${(50 + Math.sin(angle) * 50).toFixed(3)}%`, translate: "-50% -50%" }}
            >
              <span
                className="logo-mask size-6 animate-[spin_40s_linear_infinite_reverse] text-white"
                style={{ "--logo": `url(/stack/${logo.file}.svg)` } as React.CSSProperties}
                title={logo.name}
              />
            </span>
          );
        })}
      </div>
      {/* Real screens from Cray Salon: the customer's home and the owner's day. */}
      <div className="relative flex gap-4">
        <div className="relative aspect-[800/1740] w-24 -rotate-6 overflow-hidden rounded-[1.5rem] border-[3px] border-ink bg-ink shadow-[var(--shadow-lift)] md:w-[7.5rem]">
          <Image src="/apps/cray-salon-home.webp" alt="Cray Salon app, customer home screen" fill sizes="120px" className="rounded-[1.3rem] object-cover" />
        </div>
        <div className="relative aspect-[800/1740] w-24 translate-y-6 rotate-6 overflow-hidden rounded-[1.5rem] border-[3px] border-ink bg-ink shadow-[var(--shadow-lift)] md:w-[7.5rem]">
          <Image src="/apps/cray-salon-today.webp" alt="Cray Salon app, owner's bookings for today" fill sizes="120px" className="rounded-[1.3rem] object-cover" />
        </div>
      </div>
    </div>
  );
}

function SocialVisual() {
  const tiles = [
    { icon: Camera, label: "Shoot", tone: "bg-ink text-canvas" },
    { icon: FilmSlate, label: "Reels", tone: "card text-ink" },
    { icon: PenNib, label: "Captions", tone: "bg-indigo text-white" },
    { icon: CalendarCheck, label: "Schedule", tone: "card text-ink" },
    { icon: null, label: "Crayora", tone: "card text-indigo" },
    { icon: Hash, label: "Reach", tone: "bg-ink text-canvas" },
    { icon: ChatsCircle, label: "Replies", tone: "bg-indigo text-white" },
    { icon: Heart, label: "Community", tone: "bg-ink text-canvas" },
    { icon: ChartLineUp, label: "Reports", tone: "card text-ink" },
  ];
  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-3 gap-2 md:gap-3" data-visual>
      {tiles.map(({ icon: Icon, label, tone }) => (
        <div key={label} className={`flex aspect-square flex-col justify-between rounded-2xl p-3 md:p-4 ${tone}`}>
          {Icon ? <Icon weight="duotone" className="size-7 md:size-9" /> : <Sparkle className="size-10 md:size-12" />}
          <span className="text-xs font-semibold md:text-sm">{label}</span>
        </div>
      ))}
    </div>
  );
}

function SoftwareVisual() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-xl [perspective:1400px]" data-visual>
      <div className="absolute inset-0 [transform:rotateY(-14deg)_rotateX(8deg)] [transform-style:preserve-3d]">
        <Shot slug="mayur" sizes="(min-width: 768px) 28vw, 65vw" className="absolute left-0 top-0 w-[68%] [transform:translateZ(-80px)]" />
        <Shot slug="clienter" sizes="(min-width: 768px) 28vw, 65vw" className="absolute right-0 top-[18%] w-[68%] [transform:translateZ(-40px)]" />
        <Shot slug="edusaarthi-india" sizes="(min-width: 768px) 32vw, 75vw" className="absolute bottom-0 left-[10%] w-[78%]" />
      </div>
    </div>
  );
}

export function ServiceVisual({ kind }: { kind: ServiceKey }) {
  switch (kind) {
    case "web":
      return <WebVisual />;
    case "apps":
      return <AppsVisual />;
    case "social":
      return <SocialVisual />;
    case "software":
      return <SoftwareVisual />;
  }
}
