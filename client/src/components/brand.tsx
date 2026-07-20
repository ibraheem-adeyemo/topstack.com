/**
 * TopStak "Stacked Editorial" shared brand components.
 * Style: Stak Indigo #1E1B4B, Ecosystem Teal #0FB5AE, Energy Coral #FF6B4A (CTA only).
 * Motifs: stack seam dividers, mini stack icon, "by TopStak" endorsement lockups.
 */
import { useEffect, useRef, type ReactNode } from "react";

export const ASSETS = {
  // TODO: pending real brand SVGs — drop files with these exact names into
  // client/public/stack-storage/ and these will resolve automatically.
  logoFull: "/stack-storage/topstak-logo-fullcolor.svg",
  logoWhite: "/stack-storage/topstak-logo-white.svg",
  iconWhite: "/stack-storage/topstak-icon-white.svg",
  iconFull: "/stack-storage/topstak-icon-fullcolor.png",
  appIcon: "/stack-storage/topstak-appicon.png",
  heroEntrepreneur: "/stack-storage/hero_entrepreneur.png",
  flywheelStudent: "/stack-storage/flywheel_student.png",
  flywheelMerchant: "/stack-storage/flywheel_merchant.png",
  trustAbstract: "/stack-storage/trust_abstract.png",
  storyTeam: "/stack-storage/story_team.png",
};

/** Scroll-reveal wrapper: adds .in-view when it enters the viewport. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "span";
}) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in-view");
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      // @ts-expect-error ref typing across dynamic tags
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/** Thin three-layer slanted divider echoing the Rising Stack mark. */
export function StackSeam({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden
      className={`relative h-8 overflow-hidden ${flip ? "rotate-180" : ""}`}
    >
      <div
        className="absolute inset-x-[-4%] h-3 bg-indigo-deep"
        style={{ top: "60%", transform: "rotate(-1.6deg)" }}
      />
      <div
        className="absolute inset-x-[-4%] h-3 bg-trust-blue"
        style={{ top: "34%", transform: "rotate(-1.6deg)" }}
      />
      <div
        className="absolute inset-x-[-4%] h-3 bg-eco-teal"
        style={{ top: "8%", transform: "rotate(-1.6deg)" }}
      />
    </div>
  );
}

/** Small-caps "by TopStak" endorsement lockup with mini stack icon. */
export function Endorsement({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
        light ? "text-white/70" : "text-indigo-deep/60"
      }`}
    >
      <img
        src={light ? ASSETS.iconWhite : ASSETS.iconFull}
        alt=""
        className="h-3.5 w-3.5"
      />
      by TopStak
    </span>
  );
}

/** Teal uppercase eyebrow label used above section titles. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-eco-teal">
      {children}
    </p>
  );
}
