import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import SiteFooter from "@/components/SiteFooter";
import { INDUSTRIES } from "@/lib/industrial-data";
import {
  ArrowRightIcon,
  CogIcon,
  DraftCompassIcon,
  FileSpecIcon,
  LayersIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@/components/Icons";

const QUICK_SECTIONS = [
  {
    href: "/capabilities",
    code: "01",
    title: "Capabilities",
    summary: "Direct catalog ordering, custom CAD manufacturing, and batch QC fulfillment.",
    icon: DraftCompassIcon,
  },
  {
    href: "/catalog",
    code: "02",
    title: "Product Catalog",
    summary: "Rotary oil seals, AS568 O-rings, flexible shaft couplings, and flange gaskets.",
    icon: LayersIcon,
  },
  {
    href: "/procurement",
    code: "03",
    title: "Procurement Flow",
    summary: "Versioned quotations, B2B/B2C account tiers, and tracked production.",
    icon: TruckIcon,
  },
  {
    href: "/engineering",
    code: "04",
    title: "Engineering Specs",
    summary: "Compound comparison across NBR, FKM Viton®, EPDM, VMQ, and PTFE.",
    icon: CogIcon,
  },
  {
    href: "/contact",
    code: "05",
    title: "RFQ & Contact",
    summary: "Submit specifications or custom part requirements for under-24h quoting.",
    icon: FileSpecIcon,
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* 1. COMPACT ABOVE-THE-FOLD HERO */}
        <section className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800">
          <div className="absolute inset-0 bg-engineering-grid opacity-80" aria-hidden="true" />
          <div
            className="absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-300">
                  <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                  <span className="font-mono tracking-wide uppercase">
                    B2B &amp; B2C Industrial Supply Portal
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
                  Precision{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-blue-500">
                    Rubber &amp; Sealing
                  </span>{" "}
                  Systems Built for Industry
                </h1>

                <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                  Rotary oil seals, metric and AS568 O-rings, elastomeric shaft couplings, and custom-fabricated gaskets—backed by live stock reservation and CAD-driven quotations.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/catalog"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 transition"
                  >
                    <span>Browse Catalog</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:border-slate-600 transition"
                  >
                    <span>Request Quotation</span>
                  </Link>
                </div>

                <div className="pt-5 border-t border-slate-800/90 grid grid-cols-3 gap-6 max-w-md">
                  <div>
                    <p className="font-mono text-2xl font-bold text-white">500+</p>
                    <p className="mt-0.5 text-xs text-slate-400">Stocked SKUs</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold text-white">10+ Yrs</p>
                    <p className="mt-0.5 text-xs text-slate-400">Experience</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold text-white">&lt;24h</p>
                    <p className="mt-0.5 text-xs text-slate-400">RFQ Turnaround</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Studio Showcase Card */}
              <div className="lg:col-span-6">
                <div className="relative rounded-3xl border border-slate-800 bg-slate-900/90 p-2.5 shadow-2xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900">
                    <Image
                      src="/images/hero-industrial.jpg"
                      alt="KYZ Industrial precision rotary oil seals, NBR and FKM O-rings, shaft coupling spider, and PTFE gasket"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-700/80 px-3 py-1.5 font-mono text-[11px] text-slate-200">
                        <ShieldCheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                        QA Verified Elastomers
                      </span>
                      <span className="rounded-lg bg-blue-600/90 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] font-semibold text-white">
                        ±0.05 mm Tolerance
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl border border-slate-700/70 bg-slate-950/85 backdrop-blur-md p-3.5">
                      <div className="grid grid-cols-3 gap-4 text-left">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            Compounds
                          </p>
                          <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                            NBR • FKM • PTFE
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            Thermal Range
                          </p>
                          <p className="mt-0.5 font-mono text-xs sm:text-sm font-semibold text-blue-400">
                            -60°C / +260°C
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            Fulfillment
                          </p>
                          <p className="mt-0.5 text-xs sm:text-sm font-semibold text-emerald-400">
                            Nationwide
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. DIRECT ACCESS DIRECTORY (Zero Scroll Fatigue) */}
        <section className="py-14 bg-slate-50 bg-engineering-grid-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Direct Access
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  Jump Straight to What You Need
                </h2>
              </div>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition"
              >
                <span>Open Client Portal</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {QUICK_SECTIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs hover:shadow-lg hover:border-blue-400 transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          {item.code}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                      <span>Open</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. INDUSTRIES TRUST BAR */}
        <section className="bg-white border-t border-slate-200/80 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 shrink-0">
              Trusted Across Sectors
            </span>
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-8 gap-y-2">
              {INDUSTRIES.map((industry) => (
                <span
                  key={industry}
                  className="text-sm font-semibold text-slate-700 flex items-center gap-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600/70" />
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
