import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/PageHeader";
import SiteFooter from "@/components/SiteFooter";
import { MATERIAL_SPECS } from "@/lib/industrial-data";
import { ArrowRightIcon, ShieldCheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Engineering & Materials | KYZ Industrial Products",
  description:
    "Elastomer and polymer compound specifications including NBR, FKM Viton, EPDM, Silicone VMQ, and Virgin PTFE.",
};

const STANDARDS = [
  { code: "DIN 3760 / ISO 6194", detail: "Radial shaft lip seals dimensions and tolerances" },
  { code: "AS568 / ISO 3601", detail: "Standard O-ring cross-sections and fluid power sizing" },
  { code: "ASME B16.21 / EN 1514", detail: "Non-metallic flat flange gasket geometry" },
  { code: "ASTM D2000", detail: "Standard classification system for rubber products" },
];

export default function EngineeringPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        <PageHeader
          breadcrumb="Engineering"
          eyebrow="Material Reference & Compliance"
          title="Elastomer & Polymer Compound Specifications"
          description="Select the optimal compound for your operating temperature, shaft speed, durometer, and chemical media."
          action={
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
            >
              <span>Consult Engineering</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />

        <section className="py-12 md:py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Material Reference Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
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

            {/* Standards Compliance Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STANDARDS.map((std) => (
                <div
                  key={std.code}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-2xs"
                >
                  <div className="flex items-center gap-2 text-blue-600 mb-3">
                    <ShieldCheckIcon className="h-5 w-5" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-950">
                      {std.code}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{std.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
