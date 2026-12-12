import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import CatalogPreview from "@/components/CatalogPreview";
import ContactSection from "@/components/ContactSection";
import { BrandLogo } from "@/components/BrandLogo";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  DraftCompassIcon,
  LayersIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@/components/Icons";

const INDUSTRIES = [
  "Hydraulic & Pneumatic",
  "Automotive & Fleet",
  "Food & Beverage",
  "Marine & Offshore",
  "Power Generation",
  "Heavy Manufacturing",
];

const CAPABILITIES = [
  {
    code: "CAP-01",
    title: "Direct Catalog Ordering",
    description:
      "Browse standard oil seals, O-rings, couplings, and gaskets by material and dimension. Reserve real-time stock and pay via Bank Transfer, Card, GCash, or Maya.",
    highlights: ["Real-time stock reservation", "Metric & imperial sizing", "Instant order confirmation"],
    icon: LayersIcon,
  },
  {
    code: "CAP-02",
    title: "Custom CAD Manufacturing",
    description:
      "Submit technical drawings, reference images, or spec sheets for non-standard profiles. Receive itemized, versioned quotations with verified production lead times.",
    highlights: ["CAD & blueprint review", "Versioned quote revisions", "Prototype to batch runs"],
    icon: DraftCompassIcon,
  },
  {
    code: "CAP-03",
    title: "Quality Inspection & Fulfillment",
    description:
      "Every custom and stocked dispatch passes dimensional and durometer verification before leaving our plant, with flexible warehouse pickup or nationwide delivery.",
    highlights: ["Durometer & tolerance QC", "Live production milestones", "Pickup or tracked delivery"],
    icon: TruckIcon,
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Submit Cart or Technical Specs",
    description:
      "Add standard variants directly to your cart or open a Custom Manufacturing request with CAD drawings and material notes.",
  },
  {
    step: "02",
    title: "Review Versioned Quotation",
    description:
      "Our sales engineers issue an itemized quote with unit pricing, total amount, validity window, and exact lead time per line item.",
  },
  {
    step: "03",
    title: "Confirm Payment & Production",
    description:
      "Approve the quotation to lock inventory reservations or initiate tracked fabrication jobs through quality inspection.",
  },
  {
    step: "04",
    title: "Facility Pickup or Dispatch",
    description:
      "Track fulfillment status in real time—collect directly from our warehouse or receive tracked nationwide delivery.",
  },
];

const MATERIAL_SPECS = [
  {
    compound: "NBR (Nitrile Buna-N)",
    code: "DIN 3760 / ASTM D2000",
    temp: "-40°C to +120°C",
    hardness: "70–90 Shore A",
    resistance: "Mineral oils, hydraulic fluids, fuels, grease",
  },
  {
    compound: "FKM (Fluoroelastomer / Viton®)",
    code: "ISO 3601 / ASTM D1418",
    temp: "-25°C to +230°C",
    hardness: "75–90 Shore A",
    resistance: "High heat, aggressive chemicals, synthetic lubricants",
  },
  {
    compound: "EPDM (Ethylene Propylene)",
    code: "FDA / WRAS Compatible",
    temp: "-50°C to +150°C",
    hardness: "60–85 Shore A",
    resistance: "Steam, hot water, ozone, UV, polar solvents",
  },
  {
    compound: "VMQ (Industrial Silicone)",
    code: "FDA 21 CFR 177.2600",
    temp: "-60°C to +220°C",
    hardness: "50–80 Shore A",
    resistance: "Extreme cold/heat cycling, food-grade & dry heat",
  },
  {
    compound: "Virgin PTFE & Filled PTFE",
    code: "ASME B16.21",
    temp: "-200°C to +260°C",
    hardness: "55–65 Shore D",
    resistance: "Universal chemical inertness, low-friction rotary/static",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800 scroll-mt-20"
        >
          <div className="absolute inset-0 bg-engineering-grid opacity-80" aria-hidden="true" />
          <div
            className="absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-8">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300">
                  <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                  <span className="font-mono tracking-wide uppercase">
                    B2B Procurement &amp; B2C Direct Portal
                  </span>
                </div>

                <div className="space-y-5">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
                    Precision{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-blue-500">
                      Rubber &amp; Sealing
                    </span>{" "}
                    Systems Built for Industry
                  </h1>
                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                    KYZ Industrial supplies precision rotary oil seals, metric and AS568 O-rings, elastomeric shaft couplings, and custom-fabricated flange gaskets—backed by real-time stock reservation and CAD-driven quotation workflows.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3.5">
                  <Link
                    href="#products"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 transition"
                  >
                    <span>Explore Product Catalog</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-7 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:border-slate-600 transition"
                  >
                    <span>Request Custom Quotation</span>
                  </Link>
                </div>

                {/* Engineering Proof Bar */}
                <div className="pt-6 border-t border-slate-800/90 grid grid-cols-3 gap-6 max-w-lg">
                  <div>
                    <p className="font-mono text-2xl sm:text-3xl font-bold text-white">500+</p>
                    <p className="mt-1 text-xs font-medium text-slate-400">Stocked SKUs &amp; Variants</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl sm:text-3xl font-bold text-white">10+ Yrs</p>
                    <p className="mt-1 text-xs font-medium text-slate-400">Industrial Expertise</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl sm:text-3xl font-bold text-white">&lt;24h</p>
                    <p className="mt-1 text-xs font-medium text-slate-400">RFQ Turnaround</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Studio Showcase Card */}
              <div className="lg:col-span-6">
                <div className="relative rounded-3xl border border-slate-800 bg-slate-900/90 p-3 shadow-2xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900">
                    <Image
                      src="/images/hero-industrial.jpg"
                      alt="KYZ Industrial precision rotary oil seals, NBR and FKM O-rings, shaft coupling spider, and PTFE gasket on an engineering bench"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />

                    {/* Top Floating Spec Pill */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-700/80 px-3 py-1.5 font-mono text-[11px] text-slate-200">
                        <ShieldCheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                        QA Verified Elastomers
                      </span>
                      <span className="rounded-lg bg-blue-600/90 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] font-semibold text-white">
                        ±0.05 mm Tolerance
                      </span>
                    </div>

                    {/* Bottom Technical Readout Bar */}
                    <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-slate-700/70 bg-slate-950/85 backdrop-blur-md p-4">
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

        {/* 2. INDUSTRIES SERVED STRIP */}
        <section className="bg-white border-b border-slate-200/80 py-6">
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

        {/* 3. CORE CAPABILITIES */}
        <section id="services" className="py-24 bg-slate-50 bg-engineering-grid-light scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
                <span className="h-px w-6 bg-blue-600" />
                End-to-End Capabilities
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
                Built for Both Routine Replacements and Custom Fabrication
              </h2>
              <p className="mt-3 text-base md:text-lg text-slate-600">
                One unified supply platform connecting stocked industrial components, custom engineering fabrication, and nationwide logistics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.code}
                    className="group bg-white rounded-2xl border border-slate-200/90 p-8 shadow-2xs hover:shadow-xl hover:border-blue-300/80 transition-all duration-300 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {cap.code}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-950 mb-3">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                      {cap.description}
                    </p>
                    <ul className="space-y-2.5 pt-5 border-t border-slate-100">
                      {cap.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                          <CheckCircleIcon className="h-4 w-4 text-blue-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. FEATURED PRODUCT CATALOG */}
        <CatalogPreview />

        {/* 5. DIGITAL PROCUREMENT WORKFLOW */}
        <section id="process" className="py-24 bg-slate-950 text-white border-y border-slate-800 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3">
                  <span className="h-px w-6 bg-blue-400" />
                  Digital Procurement Flow
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                  From Technical Inquiry to Tracked Delivery
                </h2>
              </div>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition shrink-0"
              >
                <span>Access Client Portal</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-slate-800 bg-slate-900/70 p-6 hover:border-blue-500/50 transition"
                >
                  <span className="inline-flex items-center justify-center rounded-lg bg-blue-600/15 border border-blue-500/30 px-3 py-1 font-mono text-sm font-bold text-blue-400 mb-5">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. MATERIAL ENGINEERING MATRIX & ABOUT KYZ */}
        <section id="materials" className="py-24 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
            {/* Material Reference Table */}
            <div>
              <div className="max-w-2xl mb-10">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
                  <span className="h-px w-6 bg-blue-600" />
                  Material Reference
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
                  Elastomer &amp; Polymer Compound Specifications
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Select the optimal compound for your operating temperature, shaft speed, and fluid compatibility.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="bg-slate-950 text-slate-200 text-xs font-mono uppercase tracking-wider">
                      <th className="py-4 px-6 font-semibold">Compound</th>
                      <th className="py-4 px-6 font-semibold">Reference Standard</th>
                      <th className="py-4 px-6 font-semibold">Temp Range</th>
                      <th className="py-4 px-6 font-semibold">Durometer</th>
                      <th className="py-4 px-6 font-semibold">Primary Media Resistance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white text-sm">
                    {MATERIAL_SPECS.map((spec) => (
                      <tr key={spec.compound} className="hover:bg-slate-50/90 transition">
                        <td className="py-4 px-6 font-bold text-slate-950">{spec.compound}</td>
                        <td className="py-4 px-6 font-mono text-xs text-slate-600">{spec.code}</td>
                        <td className="py-4 px-6 font-mono text-xs font-semibold text-blue-700">{spec.temp}</td>
                        <td className="py-4 px-6 font-mono text-xs text-slate-700">{spec.hardness}</td>
                        <td className="py-4 px-6 text-slate-600">{spec.resistance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* About KYZ Enterprise Strip */}
            <div
              id="about"
              className="scroll-mt-24 rounded-3xl bg-slate-50 border border-slate-200/90 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                  <span className="h-px w-6 bg-blue-600" />
                  About KYZ Industrial Products
                </span>
                <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">
                  Industrial Reliability Paired with Modern Digital Procurement
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  With over a decade of technical supply experience, KYZ Products serves maintenance teams, OEM manufacturers, and individual engineers with dependable sealing systems, shaft couplings, and precision rubber components.
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  Our client portal bridges traditional industrial manufacturing and digital convenience—enabling teams to browse technical SKUs, submit custom drawings for versioned quotations, and monitor production and delivery milestones in one place.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-2xs">
                  <p className="font-mono text-3xl font-extrabold text-blue-600">10+</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Years Experience
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-2xs">
                  <p className="font-mono text-3xl font-extrabold text-blue-600">500+</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Active SKUs
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-2xs">
                  <p className="font-mono text-3xl font-extrabold text-slate-950">B2B/C</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Dual Account Tiers
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-2xs">
                  <p className="font-mono text-3xl font-extrabold text-emerald-600">100%</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Batch QC Checked
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. RFQ & CONTACT SECTION */}
        <ContactSection />
      </main>

      {/* 8. ENTERPRISE FOOTER */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
            <div className="lg:col-span-5 space-y-4">
              <BrandLogo variant="light" href="/" />
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Precision supplier of industrial oil seals, O-rings, flexible shaft couplings, flange gaskets, and custom-engineered rubber components for B2B and B2C clients.
              </p>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-white">
                Navigation
              </h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#services" className="hover:text-white transition">Capabilities</Link></li>
                <li><Link href="#products" className="hover:text-white transition">Product Catalog</Link></li>
                <li><Link href="#process" className="hover:text-white transition">Procurement Flow</Link></li>
                <li><Link href="#materials" className="hover:text-white transition">Material Specs</Link></li>
                <li><Link href="#contact" className="hover:text-white transition">Request Quote</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-white">
                Product Lines
              </h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#products" className="hover:text-white transition">Rotary Oil Seals</Link></li>
                <li><Link href="#products" className="hover:text-white transition">Precision O-Rings</Link></li>
                <li><Link href="#products" className="hover:text-white transition">Shaft Couplings</Link></li>
                <li><Link href="#products" className="hover:text-white transition">Flange Gaskets</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-white">
                Client Portal
              </h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/login" className="hover:text-white transition">Sign In to Portal</Link></li>
                <li><Link href="/signup" className="hover:text-white transition">Create B2B / B2C Account</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition">Customer Dashboard</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} KYZ Industrial Products. All rights reserved.</p>
            <p className="font-mono">DIN 3760 • AS568 • ASME B16.21 • ISO 3601</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
