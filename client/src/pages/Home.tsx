/**
 * TopStak ecosystem landing page — "Stacked Editorial" style.
 * Bands: white hero → white ecosystem → indigo flywheel → white trust →
 * indigo story/CTA → footer. Asymmetric splits, ghost numerals, stack seams.
 * Coral (#FF6B4A) is reserved for primary CTAs only.
 */
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Smartphone,
  GraduationCap,
  Code2,
  Store,
  ShieldCheck,
  Truck,
  Lock,
  BadgeCheck,
  Users,
  Mail,
  MessageCircle,
} from "lucide-react";
import {
  ASSETS,
  Reveal,
  StackSeam,
  Endorsement,
  Eyebrow,
} from "@/components/brand";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "How it works", href: "#flywheel" },
  { label: "Why TopStak", href: "#trust" },
  { label: "Our story", href: "#story" },
];

type Unit = {
  num: string;
  name: string;
  endorsed: boolean;
  tagline: string;
  desc: string;
  icon: typeof Smartphone;
  color: string;
  audience: "For you" | "For your business" | "For both";
};

const UNITS: Unit[] = [
  {
    num: "01",
    name: "TopStak Gadgets",
    endorsed: false,
    tagline: "Genuine devices, honest prices.",
    desc: "Smartphones, laptops, and smart devices — 100% authentic, warranty-backed, with support that actually answers.",
    icon: Smartphone,
    color: "bg-trust-blue",
    audience: "For you",
  },
  {
    num: "02",
    name: "TopStak Academy",
    endorsed: false,
    tagline: "Skills that get you hired.",
    desc: "Practical training in software development, UI/UX, AI, and cloud — plus career coaching, portfolios, and interview prep.",
    icon: GraduationCap,
    color: "bg-eco-teal",
    audience: "For you",
  },
  {
    num: "03",
    name: "TopStak Agency",
    endorsed: false,
    tagline: "Software that ships.",
    desc: "Websites, mobile apps, SaaS platforms, and AI-powered systems built for startups, SMEs, and enterprises.",
    icon: Code2,
    color: "bg-indigo-deep",
    audience: "For your business",
  },
  {
    num: "04",
    name: "Tray.ng",
    endorsed: true,
    tagline: "Your store, online in minutes.",
    desc: "The marketplace where sellers showcase products and reach more customers — no technical knowledge required.",
    icon: Store,
    color: "bg-trust-blue",
    audience: "For your business",
  },
  {
    num: "05",
    name: "Vaultlify",
    endorsed: true,
    tagline: "Money moves when both sides are happy.",
    desc: "Escrow payments that hold funds until the deal is done — so buyers and sellers can transact without fear.",
    icon: ShieldCheck,
    color: "bg-indigo-deep",
    audience: "For both",
  },
  {
    num: "06",
    name: "SwiftStack Logistics",
    endorsed: true,
    tagline: "Delivered fast. Delivered right.",
    desc: "Reliable, affordable delivery built for e-commerce — from the seller's shelf to the buyer's hands.",
    icon: Truck,
    color: "bg-eco-teal",
    audience: "For your business",
  },
];

const TRUST_POINTS = [
  {
    icon: BadgeCheck,
    title: "Genuine, always",
    desc: "Every device we sell is authentic and warranty-backed. No gray market, no surprises.",
  },
  {
    icon: Lock,
    title: "Escrow-secured payments",
    desc: "Vaultlify holds funds until both sides deliver. Fraud doesn't stand a chance.",
  },
  {
    icon: GraduationCap,
    title: "Real skills, real careers",
    desc: "Academy graduates leave with portfolios, interview readiness, and paths into paid work.",
  },
  {
    icon: Truck,
    title: "Deliveries you can track",
    desc: "SwiftStack moves your orders fast, safely, and affordably — every time.",
  },
];

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-[0_1px_0_0_oklch(0.92_0.004_286.32)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center">
          <img src={ASSETS.logoFull} alt="TopStak" className="h-11 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-indigo-deep/70 transition-colors hover:text-indigo-deep"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="btn-press inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_oklch(0.6957_0.1837_33.6/0.6)] transition-transform"
        >
          Talk to us
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cloud pt-16">
      {/* faint stacked layers backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-24 hidden w-[720px] opacity-[0.05] lg:block"
      >
        <img src={ASSETS.iconFull} alt="" className="w-full" />
      </div>
      <div className="container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-eco-teal/30 bg-eco-teal/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-indigo-deep">
              <span className="h-2 w-2 rounded-full bg-eco-teal" />
              Africa's technology ecosystem
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="max-w-2xl text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold leading-[1.05] text-indigo-deep">
              Everything you need to grow with technology.{" "}
              <span className="bg-gradient-to-r from-trust-blue to-eco-teal bg-clip-text text-transparent">
                Stacked in one place.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-indigo-deep/70">
              Genuine devices. Skills that get you hired. Software that ships.
              A marketplace, escrow-secured payments, and delivery — one
              company, one standard of trust.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#ecosystem"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_oklch(0.6957_0.1837_33.6/0.55)] transition-transform"
              >
                Explore the ecosystem
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#flywheel"
                className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-indigo-deep/15 bg-white px-7 py-3.5 text-base font-bold text-indigo-deep transition-colors hover:border-indigo-deep/40"
              >
                See how it works
              </a>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-indigo-deep/60">
              <span className="inline-flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-eco-teal" /> Genuine
                products
              </span>
              <span className="inline-flex items-center gap-2">
                <Lock className="h-4 w-4 text-eco-teal" /> Escrow-secured
                payments
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-eco-teal" /> Community of
                builders
              </span>
            </div>
          </Reveal>
        </div>
        <div className="relative lg:col-span-5">
          <Reveal delay={150}>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -left-5 -top-5 h-full w-full rounded-3xl bg-eco-teal/15"
                style={{ transform: "rotate(-2deg)" }}
              />
              <div
                aria-hidden
                className="absolute -left-2.5 -top-2.5 h-full w-full rounded-3xl bg-trust-blue/15"
                style={{ transform: "rotate(-1deg)" }}
              />
              <img
                src={ASSETS.heroEntrepreneur}
                alt="African entrepreneur growing her business with TopStak"
                className="relative w-full rounded-3xl object-cover shadow-2xl"
              />
              <div className="absolute -bottom-5 -left-6 hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:flex">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-deep">
                  <ShieldCheck className="h-5 w-5 text-eco-teal" />
                </span>
                <div>
                  <p className="text-sm font-bold text-indigo-deep">
                    Payment secured
                  </p>
                  <p className="text-xs text-indigo-deep/60">
                    Held in escrow by Vaultlify
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Ecosystem() {
  return (
      <section id="ecosystem" className="relative bg-white py-20 md:py-28 lg:pb-48">
      <div className="container">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>The ecosystem</Eyebrow>
              <h2 className="text-4xl font-extrabold leading-[1.05] text-indigo-deep md:text-6xl">
                Six ways to grow.
                <br />
                <span className="text-indigo-deep/35">One standard of trust.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-indigo-deep/60">
              Whether you're buying your first laptop, learning to code,
              building a product, or selling online — there's a TopStak
              service built for that step of your journey.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {UNITS.map((u, i) => (
            <Reveal
              key={u.name}
              delay={i * 60}
              className={i % 3 === 1 ? "lg:translate-y-10" : i % 3 === 2 ? "lg:translate-y-20" : ""}
            >
              <article className="lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-indigo-deep/8 bg-cloud p-7">
                <span className="ghost-numeral pointer-events-none absolute -right-3 -top-6 text-[8rem]">
                  {u.num}
                </span>
                <span
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${u.color}`}
                >
                  <u.icon className="h-6 w-6 text-white" />
                </span>
                <div className="mb-1 flex items-center gap-2">
                  <h3 className="text-lg font-extrabold text-indigo-deep">
                    {u.name}
                  </h3>
                </div>
                {u.endorsed && (
                  <div className="mb-2">
                    <Endorsement />
                  </div>
                )}
                <p className="mb-2 text-sm font-bold text-trust-blue">
                  {u.tagline}
                </p>
                <p className="flex-1 text-sm leading-relaxed text-indigo-deep/65">
                  {u.desc}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="rounded-full bg-indigo-deep/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-indigo-deep/60">
                    {u.audience}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-indigo-deep/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-eco-teal" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Flywheel() {
  return (
    <>
      <StackSeam />
      <section
        id="flywheel"
        className="relative bg-indigo-deep py-20 text-white md:py-28"
      >
        <span className="ghost-numeral ghost-numeral-light pointer-events-none absolute left-4 top-10 hidden text-[10rem] lg:block">
          ↺
        </span>
        <div className="container">
          <div className="mb-16 max-w-3xl">
            <Reveal>
              <Eyebrow>How it works</Eyebrow>
              <h2 className="text-4xl font-extrabold leading-[1.05] md:text-6xl">
                Every service feeds the next.{" "}
                <span className="text-eco-teal">That's the flywheel.</span>
              </h2>
              <p className="mt-4 text-white/65">
                Start anywhere in the ecosystem — each step naturally unlocks
                the next, so your growth compounds.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* Student journey */}
            <Reveal>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
                <img
                  src={ASSETS.flywheelStudent}
                  alt="A student learning to code at TopStak Academy"
                  className="h-56 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-8">
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-eco-teal">
                    The builder's journey
                  </p>
                  <ol className="space-y-4">
                    {[
                      ["Gadgets", "Get a reliable laptop at an honest price."],
                      ["Academy", "Learn in-demand skills with real mentorship."],
                      ["Agency", "Build products and earn on real projects."],
                    ].map(([step, desc], i) => (
                      <li key={step} className="flex gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-eco-teal text-sm font-extrabold text-indigo-deep">
                          {i + 1}
                        </span>
                        <div>
                          <p className="font-bold">{step}</p>
                          <p className="text-sm text-white/60">{desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 border-t border-white/10 pt-4 text-sm text-white/50">
                    From first device to first paycheck — inside one ecosystem.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Merchant journey */}
            <Reveal delay={100}>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
                <img
                  src={ASSETS.flywheelMerchant}
                  alt="A merchant fulfilling orders from her Tray.ng store"
                  className="h-56 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-8">
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-eco-teal">
                    The merchant's journey
                  </p>
                  <ol className="space-y-4">
                    {[
                      ["Tray.ng", "Showcase your products and reach new customers."],
                      ["Vaultlify", "Close deals safely with escrow-secured payments."],
                      ["SwiftStack", "Deliver fast, affordably, and reliably."],
                    ].map(([step, desc], i) => (
                      <li key={step} className="flex gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-eco-teal text-sm font-extrabold text-indigo-deep">
                          {i + 1}
                        </span>
                        <div>
                          <p className="font-bold">{step}</p>
                          <p className="text-sm text-white/60">{desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 border-t border-white/10 pt-4 text-sm text-white/50">
                    From first listing to happy customer — without the fear.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <StackSeam flip />
    </>
  );
}

function Trust() {
  return (
    <section id="trust" className="relative bg-white py-20 md:py-28">
      <span className="ghost-numeral pointer-events-none absolute right-6 top-8 hidden text-[11rem] lg:block">
        06+
      </span>
      <div className="container grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Why TopStak</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.05] text-indigo-deep md:text-5xl">
              Trust isn't a feature.{" "}
              <span className="text-indigo-deep/35">It's the whole point.</span>
            </h2>
            <p className="mt-4 text-indigo-deep/65">
              Online commerce in Africa has a trust problem — fake products,
              payment fraud, failed deliveries. TopStak was built to fix that,
              end to end.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <img
              src={ASSETS.trustAbstract}
              alt="Layers of trust — the TopStak stack"
              className="mt-8 w-full rounded-2xl object-cover shadow-lg"
            />
          </Reveal>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          {TRUST_POINTS.map((t, i) => (
            <Reveal
              key={t.title}
              delay={i * 60}
              className={i % 2 === 1 ? "sm:translate-y-8" : ""}
            >
              <div className="lift h-full rounded-2xl border border-indigo-deep/8 bg-cloud p-7">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-deep">
                  <t.icon className="h-5 w-5 text-eco-teal" />
                </span>
                <h3 className="mb-2 font-extrabold text-indigo-deep">
                  {t.title}
                </h3>
                <p className="text-sm leading-relaxed text-indigo-deep/65">
                  {t.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="bg-cloud py-20 md:py-28">
      <div className="container grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="order-2 lg:order-1 lg:col-span-6">
          <img
            src={ASSETS.storyTeam}
            alt="The TopStak team collaborating"
            className="w-full rounded-3xl object-cover shadow-xl"
          />
        </Reveal>
        <div className="order-1 lg:order-2 lg:col-span-6">
          <Reveal>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.05] text-indigo-deep md:text-5xl">
              African roots.{" "}
              <span className="bg-gradient-to-r from-trust-blue to-eco-teal bg-clip-text text-transparent">
                Global standards.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-6 space-y-4 text-indigo-deep/70">
              <p>
                TopStak began with a simple observation: technology creates
                opportunity, but too many people and businesses across Africa
                are locked out — by fake products, unaffordable training,
                unreliable software vendors, and commerce they can't trust.
              </p>
              <p>
                So we built the missing infrastructure ourselves. A place to
                buy genuine devices. A school that teaches skills employers
                actually pay for. An agency that ships world-class software. A
                marketplace, an escrow system, and a delivery network that make
                online business safe.
              </p>
              <p className="font-semibold text-indigo-deep">
                One company. One ecosystem. One standard of trust — built in
                Africa, for the world.
              </p>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                ["6", "Integrated services"],
                ["1", "Unified ecosystem"],
                ["∞", "Opportunities unlocked"],
              ].map(([n, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-indigo-deep/8 bg-white p-5 text-center"
                >
                  <p className="font-display text-3xl font-extrabold text-trust-blue">
                    {n}
                  </p>
                  <p className="mt-1 text-xs font-medium text-indigo-deep/60">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <>
      <StackSeam />
      <section
        id="contact"
        className="relative overflow-hidden bg-indigo-deep py-20 text-white md:py-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 bottom-[-60px] w-[420px] opacity-10"
        >
          <img src={ASSETS.iconWhite} alt="" className="w-full" />
        </div>
        <div className="container relative">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>Get started</Eyebrow>
              <h2 className="text-4xl font-extrabold leading-[1.02] md:text-6xl">
                Ready to stack
                <br />
                your next win?
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/65">
                Tell us what you're building — a career, a business, or a
                product — and we'll show you exactly where to start in the
                ecosystem.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/2340000000000"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_oklch(0.6957_0.1837_33.6/0.55)] transition-transform"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <a
                  href="mailto:hello@topstak.com"
                  className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-white/20 px-7 py-3.5 text-base font-bold text-white transition-colors hover:border-white/50"
                >
                  <Mail className="h-5 w-5" />
                  hello@topstak.com
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-indigo-deep pb-10 pt-14 text-white">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src={ASSETS.logoWhite} alt="TopStak" className="h-12 w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
              Africa's technology ecosystem. We simplify technology to help
              people and businesses grow — one company, one standard of trust.
            </p>
          </div>
          <div className="md:col-span-4">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-white/40">
              The ecosystem
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm text-white/70">
              {UNITS.map((u) => (
                <li key={u.name}>
                  <a
                    href="#ecosystem"
                    className="transition-colors hover:text-white"
                  >
                    {u.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-white/40">
              Company
            </p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#story" className="transition-colors hover:text-white">
                  Our story
                </a>
              </li>
              <li>
                <a href="#trust" className="transition-colors hover:text-white">
                  Why TopStak
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} TopStak Technologies. All rights
            reserved.
          </p>
          <p>Empowering Your Digital Future.</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <div className="min-h-screen bg-cloud">
      <Header />
      <main>
        <Hero />
        <Ecosystem />
        <Flywheel />
        <Trust />
        <Story />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
