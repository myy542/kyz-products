import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { CheckCircleIcon } from "@/components/Icons";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const PORTAL_BENEFITS = [
  "Direct catalog ordering with live inventory reservation",
  "Upload CAD drawings & specs for versioned quotations",
  "Track production QC milestones and nationwide dispatch",
];

export default function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50">
      {/* Left Brand Showcase Panel */}
      <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-slate-950 text-white p-10 xl:p-14 relative overflow-hidden border-r border-slate-800">
        <div className="absolute inset-0 bg-engineering-grid opacity-80" aria-hidden="true" />
        <div
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between">
          <BrandLogo variant="light" href="/" portalLabel="Portal" />
          <Link
            href="/"
            className="text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            &larr; Back to Website
          </Link>
        </div>

        <div className="relative z-10 space-y-8 my-auto py-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-300 mb-4">
              B2B &amp; B2C Procurement
            </span>
            <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight">
              Industrial Supply &amp; Custom Manufacturing Portal
            </h1>
            <p className="mt-4 text-sm xl:text-base text-slate-300 leading-relaxed">
              Access standardized sealing catalogs, request tailored manufacturing quotes, and monitor fulfillment from a single workspace.
            </p>
          </div>

          <ul className="space-y-3.5">
            {PORTAL_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-slate-200">
                <CheckCircleIcon className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 pt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>DIN 3760 • AS568 • ISO 3601</span>
          <span>&copy; {new Date().getFullYear()} KYZ</span>
        </div>
      </aside>

      {/* Right Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center px-4 py-10 sm:px-8 lg:px-14">
        <div className="lg:hidden mb-8 flex items-center justify-between max-w-md w-full mx-auto">
          <BrandLogo variant="dark" href="/" portalLabel="Portal" />
          <Link
            href="/"
            className="text-xs font-semibold text-slate-600 hover:text-slate-950 transition"
          >
            &larr; Website
          </Link>
        </div>

        <div className="w-full max-w-md mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              {title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
