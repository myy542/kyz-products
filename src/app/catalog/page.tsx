import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/PageHeader";
import CatalogPreview from "@/components/CatalogPreview";
import SiteFooter from "@/components/SiteFooter";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Product Catalog | KYZ Industrial Products",
  description:
    "Browse rotary shaft oil seals, precision O-rings, flexible shaft couplings, and industrial flange gaskets.",
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawCategory = params.category;
  const initialCategory = Array.isArray(rawCategory) ? rawCategory[0] : rawCategory;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        <PageHeader
          breadcrumb="Catalog"
          eyebrow="Core Product Lines"
          title="Engineered Sealing & Power Transmission Catalog"
          description="Standard stocked SKUs ready for immediate reservation alongside custom-molded and CNC-cut specifications."
          action={
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
            >
              <span>Portal Ordering</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />

        <CatalogPreview initialCategory={initialCategory} />
      </main>

      <SiteFooter />
    </div>
  );
}
