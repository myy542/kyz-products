import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRightIcon,
  FileSpecIcon,
  LayersIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@/components/Icons";

async function DashboardContent() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select(`*, user_roles (roles (role_name)), customer_profiles (*)`)
    .eq("id", user.id)
    .single();

  const roles: string[] =
    profile?.user_roles?.map((ur: { roles: { role_name: string } }) => ur.roles.role_name) || [];
  const isAdmin = roles.includes("admin");
  const accountLabel = roles[0] ? roles[0].replace("_", " ") : "Customer";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome Banner */}
      <section className="rounded-3xl bg-slate-950 text-white p-8 border border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400 mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            KYZ Industrial Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {profile?.full_name ?? user.email}
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Manage product specifications, quotation requests, and order fulfillment status.
          </p>
        </div>
        <div className="sm:text-right shrink-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
            Access Role
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600/20 border border-blue-500/30 px-4 py-2 text-sm font-semibold text-blue-300 capitalize">
            <ShieldCheckIcon className="h-4 w-4" />
            {accountLabel}
          </span>
        </div>
      </section>

      {isAdmin ? (
        <section className="space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h2 className="text-xl font-bold text-slate-950">Admin Control Panel</h2>
            <span className="font-mono text-xs text-slate-500">OPERATIONS</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/admin/products"
              className="group bg-white p-7 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-lg hover:border-blue-300 transition"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100 mb-5 group-hover:bg-blue-600 group-hover:text-white transition">
                <LayersIcon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-950 text-lg flex items-center justify-between">
                <span>Manage Products</span>
                <ArrowRightIcon className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition" />
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Configure industrial SKUs, materials, variants, and inventory levels.
              </p>
            </Link>

            <Link
              href="/admin/orders"
              className="group bg-white p-7 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-lg hover:border-blue-300 transition"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 mb-5 group-hover:bg-emerald-600 group-hover:text-white transition">
                <TruckIcon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-950 text-lg flex items-center justify-between">
                <span>Manage Orders</span>
                <ArrowRightIcon className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 transition" />
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Review incoming customer orders, payment verification, and dispatch.
              </p>
            </Link>
          </div>
        </section>
      ) : (
        <section className="space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h2 className="text-xl font-bold text-slate-950">Customer Portal</h2>
            <span className="font-mono text-xs text-slate-500">PROCUREMENT</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/products"
              className="group bg-white p-7 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-lg hover:border-blue-300 transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition">
                  <LayersIcon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-950 text-lg flex items-center justify-between">
                    <span>Browse Catalog</span>
                    <ArrowRightIcon className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition" />
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-600">
                Explore oil seals, O-rings, couplings, and gaskets with variant specifications.
              </p>
            </Link>

            <Link
              href="/my-orders"
              className="group bg-white p-7 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-lg hover:border-blue-300 transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition">
                  <FileSpecIcon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-950 text-lg flex items-center justify-between">
                    <span>My Orders &amp; Quotations</span>
                    <ArrowRightIcon className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 transition" />
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-600">
                Track active orders, versioned quotations, and delivery milestones.
              </p>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center text-sm font-medium text-slate-500">
          Loading portal workspace...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
