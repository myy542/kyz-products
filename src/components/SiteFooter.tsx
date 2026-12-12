import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export default function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo variant="light" href="/" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Precision supplier of industrial oil seals, O-rings, flexible shaft couplings, flange gaskets, and custom-engineered rubber components for B2B and B2C clients.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-white">
              Sections
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/capabilities" className="hover:text-white transition">Capabilities</Link></li>
              <li><Link href="/catalog" className="hover:text-white transition">Catalog</Link></li>
              <li><Link href="/procurement" className="hover:text-white transition">Procurement</Link></li>
              <li><Link href="/engineering" className="hover:text-white transition">Engineering</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">RFQ &amp; Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-white">
              Product Lines
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/catalog?category=Oil+Seals" className="hover:text-white transition">Rotary Oil Seals</Link></li>
              <li><Link href="/catalog?category=O-Rings" className="hover:text-white transition">Precision O-Rings</Link></li>
              <li><Link href="/catalog?category=Couplings" className="hover:text-white transition">Shaft Couplings</Link></li>
              <li><Link href="/catalog?category=Gaskets" className="hover:text-white transition">Flange Gaskets</Link></li>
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

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} KYZ Industrial Products. All rights reserved.</p>
          <p className="font-mono">DIN 3760 • AS568 • ASME B16.21 • ISO 3601</p>
        </div>
      </div>
    </footer>
  );
}
