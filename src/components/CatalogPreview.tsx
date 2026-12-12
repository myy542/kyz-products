"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export interface CatalogItem {
  id: string;
  skuSeries: string;
  name: string;
  category: "Oil Seals" | "O-Rings" | "Couplings" | "Gaskets";
  image: string;
  imageAlt: string;
  summary: string;
  materials: string[];
  tempRange: string;
  standard: string;
  customizable: boolean;
}

const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "oil-seals",
    skuSeries: "KYZ-TC / SC SERIES",
    name: "Rotary Shaft Oil Seals",
    category: "Oil Seals",
    image: "/images/product-oil-seals.jpg",
    imageAlt: "Precision double-lip rotary shaft oil seals with garter spring",
    summary:
      "Double-lip elastomeric radial shaft seals with stainless garter spring and rigid steel casing for high-RPM retention.",
    materials: ["NBR 70", "FKM (Viton®)", "ACM"],
    tempRange: "-40°C to +200°C",
    standard: "DIN 3760 / ISO 6194",
    customizable: true,
  },
  {
    id: "o-rings",
    skuSeries: "KYZ-OR / AS568",
    name: "Precision Industrial O-Rings",
    category: "O-Rings",
    image: "/images/product-orings.jpg",
    imageAlt: "Assortment of NBR, FKM Viton, and silicone industrial O-rings",
    summary:
      "Static and dynamic hydraulic/pneumatic sealing rings in metric and imperial cross-sections with tight flash tolerances.",
    materials: ["NBR", "FKM", "EPDM", "Silicone VMQ"],
    tempRange: "-55°C to +230°C",
    standard: "AS568 / ISO 3601",
    customizable: true,
  },
  {
    id: "couplings",
    skuSeries: "KYZ-JC / L-SERIES",
    name: "Elastomeric Shaft Couplings",
    category: "Couplings",
    image: "/images/product-couplings.jpg",
    imageAlt: "CNC machined jaw coupling hubs with polyurethane spider insert",
    summary:
      "Torsionally flexible jaw couplings and polyurethane spiders engineered to dampen shock loads and shaft misalignment.",
    materials: ["PU 92A / 98A", "NBR", "Hytrel®"],
    tempRange: "-30°C to +100°C",
    standard: "DIN 740 / AGMA",
    customizable: false,
  },
  {
    id: "gaskets",
    skuSeries: "KYZ-FG / SWG",
    name: "Industrial Flange Gaskets",
    category: "Gaskets",
    image: "/images/product-gaskets.jpg",
    imageAlt: "PTFE, EPDM full-face, and spiral wound industrial flange gaskets",
    summary:
      "CNC die-cut full-face, ring-type, and spiral-wound gaskets engineered for aggressive chemical and steam pipelines.",
    materials: ["Virgin PTFE", "EPDM", "Compressed Fiber"],
    tempRange: "-200°C to +450°C",
    standard: "ASME B16.21 / EN 1514",
    customizable: true,
  },
];

const CATEGORIES = ["All", "Oil Seals", "O-Rings", "Couplings", "Gaskets"] as const;

export default function CatalogPreview() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const visibleItems =
    activeCategory === "All"
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

  const handleSelectForQuote = (productName: string) => {
    window.dispatchEvent(
      new CustomEvent("kyz:select-product", { detail: productName })
    );
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="products" className="py-24 bg-white border-t border-slate-200/70 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
              <span className="h-px w-6 bg-blue-600" />
              Core Product Lines
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
              Engineered Sealing &amp; Power Transmission Catalog
            </h2>
            <p className="mt-3 text-base md:text-lg text-slate-600">
              Standard stocked SKUs ready for immediate reservation alongside custom-molded and CNC-cut specifications.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter product categories">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
                    active
                      ? "bg-slate-950 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-300/80 transition-all duration-300"
            >
              {/* Studio Photo */}
              <div className="relative aspect-square bg-slate-100 overflow-hidden border-b border-slate-200/70">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="rounded-md bg-slate-950/85 backdrop-blur-xs px-2.5 py-1 font-mono text-[11px] font-medium text-white">
                    {item.skuSeries}
                  </span>
                </div>
                {item.customizable && (
                  <div className="absolute top-3 right-3">
                    <span className="rounded-md bg-blue-600/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
                      Custom Spec
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {item.summary}
                </p>

                {/* Materials */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.materials.map((mat) => (
                    <span
                      key={mat}
                      className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                    >
                      {mat}
                    </span>
                  ))}
                </div>

                {/* Specs Table */}
                <dl className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Temp Rating</dt>
                    <dd className="font-mono font-semibold text-slate-800">{item.tempRange}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Compliance</dt>
                    <dd className="font-mono font-semibold text-slate-800">{item.standard}</dd>
                  </div>
                </dl>

                {/* Actions */}
                <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectForQuote(item.name)}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition cursor-pointer"
                  >
                    Request Quote
                  </button>
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 transition"
                  >
                    <span>Order</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Catalog CTA Strip */}
        <div className="mt-10 rounded-2xl bg-slate-950 text-white p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
              500+ Active Industrial Variants
            </p>
            <h3 className="mt-1 text-xl font-bold">
              Need full dimensional tables, unit pricing, or live inventory availability?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Sign in to the KYZ Client Portal to browse full SKU specs, reserve stock, or upload CAD drawings for versioned quotations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
            >
              <span>Create Portal Account</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
