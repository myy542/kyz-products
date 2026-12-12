"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

export default function ContactSection() {
  const [customerType, setCustomerType] = useState<"business" | "individual">("business");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [productInterest, setProductInterest] = useState("Rotary Shaft Oil Seals");
  const [message, setMessage] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setProductInterest(customEvent.detail);
        setSubmittedRef(null);
      }
    };
    window.addEventListener("kyz:select-product", handler);
    return () => window.removeEventListener("kyz:select-product", handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete your name, email address, and technical requirements.");
      return;
    }
    setError(null);
    const refNumber = `INQ-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(refNumber);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Engineering & Sales Desk Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
                <span className="h-px w-6 bg-blue-600" />
                Request for Quotation
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
                Speak with Our Technical Sales Team
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Whether you are sourcing standard replacement seals or commissioning custom-molded parts from CAD blueprints, our engineers prepare itemized quotations with verified lead times.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-2xs">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                  B2B Procurement &amp; Custom CAD
                </p>
                <p className="mt-1 font-semibold text-slate-950">
                  Have technical drawings or spec sheets ready?
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Register a Business Portal account to attach CAD drawings, reference images, and track versioned quotations online.
                </p>
                <Link
                  href="/signup"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  <span>Register Business Account</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-2xl bg-slate-950 text-slate-200 p-6 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Response SLA
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Under 24 Business Hours
                  </span>
                </div>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Payment Channels</dt>
                    <dd className="font-medium text-white text-right">Bank Transfer, Card, GCash, Maya</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Fulfillment</dt>
                    <dd className="font-medium text-white text-right">Plant Pickup &amp; Nationwide Courier</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Operating Hours</dt>
                    <dd className="font-mono text-white text-right">Mon–Sat • 08:00–17:30</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive RFQ Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 md:p-10">
              {submittedRef ? (
                <div className="py-8 text-center space-y-5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <CheckCircleIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
                      Inquiry Reference: {submittedRef}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-950">
                      Quotation Request Prepared
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, <span className="font-semibold text-slate-900">{name}</span>. Your inquiry for{" "}
                      <span className="font-semibold text-slate-900">{productInterest}</span> has been recorded. For live quotation versioning and file uploads, continue in the Client Portal.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <Link
                      href="/signup"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition"
                    >
                      <span>Open Portal &amp; Upload Specs</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setMessage("");
                      }}
                      className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                    <div>
                      <h3 className="text-xl font-bold text-slate-950">
                        Quick Specification &amp; Quote Form
                      </h3>
                      <p className="text-sm text-slate-500">
                        Tell us your dimensions, elastomer material, or quantity.
                      </p>
                    </div>
                    <div className="inline-flex rounded-xl bg-slate-100 p-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setCustomerType("business")}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          customerType === "business"
                            ? "bg-white text-slate-950 shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Business (B2B)
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomerType("individual")}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          customerType === "individual"
                            ? "bg-white text-slate-950 shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Individual (B2C)
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="rfq-name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Juan Dela Cruz"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="rfq-email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Work or Personal Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@company.com"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {customerType === "business" ? (
                      <div>
                        <label htmlFor="rfq-company" className="block text-sm font-semibold text-slate-700 mb-1.5">
                          Company / Organization
                        </label>
                        <input
                          id="rfq-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Acme Manufacturing Corp."
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
                        />
                      </div>
                    ) : (
                      <div>
                        <label htmlFor="rfq-phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
                          Contact Number
                        </label>
                        <input
                          id="rfq-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+63 917 000 0000"
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
                        />
                      </div>
                    )}

                    <div>
                      <label htmlFor="rfq-product" className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Product Category
                      </label>
                      <select
                        id="rfq-product"
                        value={productInterest}
                        onChange={(e) => setProductInterest(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
                      >
                        <option value="Rotary Shaft Oil Seals">Rotary Shaft Oil Seals</option>
                        <option value="Precision Industrial O-Rings">Precision Industrial O-Rings</option>
                        <option value="Elastomeric Shaft Couplings">Elastomeric Shaft Couplings</option>
                        <option value="Industrial Flange Gaskets">Industrial Flange Gaskets</option>
                        <option value="Custom Molded / CNC Parts">Custom Molded / CNC Parts</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-message" className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Dimensions, Material &amp; Quantity <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="rfq-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Example: 200 pcs Oil Seal TC 45x65x10mm, FKM Viton, or request for custom EPDM flange gasket quote..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-500">
                      Need to attach CAD drawings?{" "}
                      <Link href="/signup" className="font-semibold text-blue-600 hover:underline">
                        Use the Client Portal
                      </Link>
                      .
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-7 py-3.5 text-sm font-semibold text-white hover:bg-blue-700 transition shadow-sm cursor-pointer"
                    >
                      <span>Submit Quotation Inquiry</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
