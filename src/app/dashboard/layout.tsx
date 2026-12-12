import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { BrandLogo } from "@/components/BrandLogo";

async function DashboardNav() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <nav className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <BrandLogo variant="light" href="/dashboard" portalLabel="Portal" />
            <div className="hidden md:flex items-center space-x-2">
              <Link
                href="/dashboard"
                className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-sm font-semibold border border-slate-800"
              >
                Overview
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm font-medium text-slate-400 hover:text-white transition"
            >
              Back to Website
            </Link>
            <form action="/auth/signout" method="POST">
              <button
                type="submit"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/20 hover:text-red-200 transition cursor-pointer"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Suspense fallback={<div className="h-16 bg-slate-950 w-full border-b border-slate-800" />}>
        <DashboardNav />
      </Suspense>
      <main className="flex-1">{children}</main>
    </div>
  );
}
