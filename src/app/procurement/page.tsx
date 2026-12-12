import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/PageHeader";
import SiteFooter from "@/components/SiteFooter";
import { WORKFLOW_STEPS } from "@/lib/industrial-data";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Procurement | KYZ Industrial Products",
  description:
    "End-to-end digital procurement workflow from specification submission and versioned quotation to tracked delivery.",
};

export default function ProcurementPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        <PageHeader
          breadcrumb="Procurement"
          eyebrow="Digital Procurement Flow"
          title="From Technical Inquiry to Tracked Delivery"
          description="Streamlined ordering and custom manufacturing workflow built for both B2B purchasing teams and individual engineers."
          action={
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
            >
              <span>Create Portal Account</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />

        <section className="py-12 md:py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* 4-Step Flow */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs hover:border-blue-300 hover:shadow-md transition"
                >
                  <span className="inline-flex items-center justify-center rounded-lg bg-blue-50 border border-blue-100 px-3 py-1 font-mono text-sm font-bold text-blue-700 mb-5">
                    STEP {item.step}
                  </span>
                  <h2 className="text-lg font-bold text-slate-950 mb-2.5">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* B2B vs B2C Tier Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-2xs flex flex-col">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                  B2C Direct Buyer
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-950">
                  Individual &amp; Maintenance Orders
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Ideal for technicians, workshops, and single-unit component replacements.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 flex-1">
                  <li className="flex items-center gap-2.5">
                    <CheckCircleIcon className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Instant catalog ordering with live stock reservation</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircleIcon className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>GCash, Maya, Card, and Bank Transfer checkout</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircleIcon className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Warehouse pickup or courier delivery tracking</span>
                  </li>
                </ul>
                <Link
                  href="/signup"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition"
                >
                  <span>Register Individual Account</span>
                </Link>
              </div>

              <div className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-8 shadow-sm flex flex-col">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
                  B2B Corporate Account
                </span>
                <h3 className="mt-2 text-2xl font-bold">
                  Enterprise &amp; OEM Procurement
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Built for purchasing teams requiring company billing, CAD custom runs, and versioned RFQs.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-200 flex-1">
                  <li className="flex items-center gap-2.5">
                    <CheckCircleIcon className="h-4 w-4 text-blue-400 shrink-0" />
                    <span>Corporate profile with business address &amp; TIN</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircleIcon className="h-4 w-4 text-blue-400 shrink-0" />
                    <span>Upload CAD drawings, spec sheets &amp; reference files</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircleIcon className="h-4 w-4 text-blue-400 shrink-0" />
                    <span>Versioned quotation history &amp; production job updates</span>
                  </li>
                </ul>
                <Link
                  href="/signup"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
                >
                  <span>Register Business Account</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
