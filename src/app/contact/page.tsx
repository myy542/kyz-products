import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "RFQ & Contact | KYZ Industrial Products",
  description:
    "Submit a request for quotation or technical specification inquiry to KYZ Industrial Products.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawProduct = params.product;
  const initialProduct = Array.isArray(rawProduct) ? rawProduct[0] : rawProduct;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        <PageHeader
          breadcrumb="RFQ & Contact"
          eyebrow="Request for Quotation"
          title="Speak with Our Technical Sales Team"
          description="Submit standard dimensions or custom CAD requirements and receive an itemized quotation within 24 business hours."
        />

        <ContactSection initialProduct={initialProduct} />
      </main>

      <SiteFooter />
    </div>
  );
}
