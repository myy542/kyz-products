export const INDUSTRIES = [
  "Hydraulic & Pneumatic",
  "Automotive & Fleet",
  "Food & Beverage",
  "Marine & Offshore",
  "Power Generation",
  "Heavy Manufacturing",
] as const;

export const CAPABILITIES = [
  {
    code: "CAP-01",
    title: "Direct Catalog Ordering",
    description:
      "Browse standard oil seals, O-rings, couplings, and gaskets by material and dimension. Reserve real-time stock and pay via Bank Transfer, Card, GCash, or Maya.",
    highlights: [
      "Real-time stock reservation",
      "Metric & imperial sizing",
      "Instant order confirmation",
    ],
  },
  {
    code: "CAP-02",
    title: "Custom CAD Manufacturing",
    description:
      "Submit technical drawings, reference images, or spec sheets for non-standard profiles. Receive itemized, versioned quotations with verified production lead times.",
    highlights: [
      "CAD & blueprint review",
      "Versioned quote revisions",
      "Prototype to batch runs",
    ],
  },
  {
    code: "CAP-03",
    title: "Quality Inspection & Fulfillment",
    description:
      "Every custom and stocked dispatch passes dimensional and durometer verification before leaving our plant, with flexible warehouse pickup or nationwide delivery.",
    highlights: [
      "Durometer & tolerance QC",
      "Live production milestones",
      "Pickup or tracked delivery",
    ],
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Submit Cart or Technical Specs",
    description:
      "Add standard variants directly to your cart or open a Custom Manufacturing request with CAD drawings and material notes.",
  },
  {
    step: "02",
    title: "Review Versioned Quotation",
    description:
      "Our sales engineers issue an itemized quote with unit pricing, total amount, validity window, and exact lead time per line item.",
  },
  {
    step: "03",
    title: "Confirm Payment & Production",
    description:
      "Approve the quotation to lock inventory reservations or initiate tracked fabrication jobs through quality inspection.",
  },
  {
    step: "04",
    title: "Facility Pickup or Dispatch",
    description:
      "Track fulfillment status in real time—collect directly from our warehouse or receive tracked nationwide delivery.",
  },
] as const;

export const MATERIAL_SPECS = [
  {
    compound: "NBR (Nitrile Buna-N)",
    code: "DIN 3760 / ASTM D2000",
    temp: "-40°C to +120°C",
    hardness: "70–90 Shore A",
    resistance: "Mineral oils, hydraulic fluids, fuels, grease",
  },
  {
    compound: "FKM (Fluoroelastomer / Viton®)",
    code: "ISO 3601 / ASTM D1418",
    temp: "-25°C to +230°C",
    hardness: "75–90 Shore A",
    resistance: "High heat, aggressive chemicals, synthetic lubricants",
  },
  {
    compound: "EPDM (Ethylene Propylene)",
    code: "FDA / WRAS Compatible",
    temp: "-50°C to +150°C",
    hardness: "60–85 Shore A",
    resistance: "Steam, hot water, ozone, UV, polar solvents",
  },
  {
    compound: "VMQ (Industrial Silicone)",
    code: "FDA 21 CFR 177.2600",
    temp: "-60°C to +220°C",
    hardness: "50–80 Shore A",
    resistance: "Extreme cold/heat cycling, food-grade & dry heat",
  },
  {
    compound: "Virgin PTFE & Filled PTFE",
    code: "ASME B16.21",
    temp: "-200°C to +260°C",
    hardness: "55–65 Shore D",
    resistance: "Universal chemical inertness, low-friction rotary/static",
  },
] as const;
