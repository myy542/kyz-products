import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/PageHeader";
import SiteFooter from "@/components/SiteFooter";
import { CAPABILITIES } from "@/lib/industrial-data";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  DraftCompassIcon,
  LayersIcon,
  TruckIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Capabilities | KYZ Industrial Products",
  description:
    "Direct catalog ordering, custom CAD manufacturing, and quality-verified nationwide industrial fulfillment.",
};

const CAPABILITY_ICONS = [LayersIcon, DraftCompassIcon, TruckIcon];

export default function CapabilitiesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        <PageHeader
          breadcrumb="Capabilities"
          eyebrow="End-to-End Industrial Supply"
          title="Built for Routine Replacements & Custom Fabrication"
          description="One unified platform connecting stocked sealing components, custom engineering fabrication, and nationwide logistics."
          action={
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
            >
              <span>Request Custom Quote</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />

        <section className="py-12 md:py-16 bg-slate-50 bg-engineering-grid-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {CAPABILITIES.map((cap, index) => {
                const Icon = CAPABILITY_ICONS[index];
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
                    <h2 className="text-xl font-bold text-slate-950 mb-3">
                      {cap.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                      {cap.description}
                    </p>
                    <ul className="space-y-2.5 pt-5 border-t border-slate-100">
                      {cap.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                        >
                          <CheckCircleIcon className="h-4 w-4 text-blue-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* About KYZ Summary */}
            <div className="rounded-3xl bg-white border border-slate-200/90 p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xs">
              <div className="lg:col-span-7 space-y-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                  About KYZ Industrial Products
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  Industrial Reliability Paired with Digital Convenience
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  With over a decade of technical supply experience, KYZ Products serves maintenance teams, OEM manufacturers, and individual engineers with dependable sealing systems, shaft couplings, and precision rubber components.
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <p className="font-mono text-2xl sm:text-3xl font-extrabold text-blue-600">10+</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Years Experience
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <p className="font-mono text-2xl sm:text-3xl font-extrabold text-blue-600">500+</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Active SKUs
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <p className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-950">B2B/C</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Dual Account Tiers
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <p className="font-mono text-2xl sm:text-3xl font-extrabold text-emerald-600">100%</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Batch QC Checked
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
