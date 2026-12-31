// ==========================================================================
// VYRO — single content & configuration file.
//
// Every value marked PLACEHOLDER below is clearly labelled and easy to find:
// search for "PLACEHOLDER" to see everything to replace before launch.
//
// PHOTOGRAPHY: the imagery in src/assets is AI-generated stand-in
// photography. Replace each file with real product photography when
// available (same file names keep everything working).
// ==========================================================================

export const site = {
  // Name shown in the footer copyright. Keep this as the brand name until
  // the company is incorporated; then switch to the registered name,
  // "Vyro Wellness Technologies Private Limited", and add the CIN/GSTIN.
  legalName: "VYRO Wellness",
  name: "VYRO",
  tagline: "Heat. Cold. Calm.",
  // Used sparingly (e.g. footer / brand story).
  secondaryLine: "Sehat bhi. Shakti bhi. Sukoon bhi.",
  announcement: "VYRO Glacier cold plunges are now available",
  // Where the announcement bar links to. Leave "" for plain text.
  announcementLink: "/cold-plunge" as const,

  // WhatsApp business number, international format, digits only.
  // Leave "" to hide all WhatsApp buttons. Hidden for now (24 Nov 2026): email only.
  whatsappNumber: "",

  domain: "vyrowellness.in",
  infoEmail: "info@vyrowellness.in",
  salesEmail: "sales@vyrowellness.in",
  supportEmail: "support@vyrowellness.in",
  // Primary public email (sales enquiries).
  email: "sales@vyrowellness.in",
  // Public phone number. Leave both "" to hide every phone link and Call button.
  // Hidden for now (24 Nov 2026): the site shows email only.
  phoneDisplay: "",
  phoneHref: "",
  // Confirmed by the founder (8 Nov 2026): the team replies to every enquiry within 24 hours.
  enquiryResponseTime: "within 24 hours",

  instagramHandle: "vyrowellness.in",
  instagramUrl: "https://www.instagram.com/vyrowellness.in/",
};

// The logo links home, so "Home" is not repeated in the navigation.
export const navLinks = [
  { label: "Saunas", to: "/saunas" },
  { label: "Cold Plunge", to: "/cold-plunge" },
  { label: "Red Light Therapy", to: "/red-light-therapy" },
  { label: "Wellness Spaces", to: "/wellness-spaces" },
  { label: "Commercial Wellness", to: "/commercial-wellness" },
  { label: "Our Philosophy", to: "/philosophy" },
] as const;

export const productInterests = [
  "Sauna",
  "Cold Plunge",
  "Red Light Therapy",
  "Complete Home Wellness",
  "Commercial Wellness",
  "Other",
] as const;

// Indian city names are clearly labelled examples for the enquiry form only —
// they are not a delivery-coverage or installation-availability claim.
export const exampleCities = ["Mumbai", "Delhi NCR", "Bengaluru", "Hyderabad"];

// Cold Plunge launch facts confirmed by the founder (year confirmed 8 Nov 2026).
// The Glacier launch range went on sale on this date; pages now say
// `availabilityLabel` instead of the old pre-launch wording.
export const coldPlungeLaunch = {
  availableNow: true,
  availabilityLabel: "Available now",
  day: 1,
  month: 1,
  year: 2027,
  label: "1 January 2027",
  shortLabel: "1 Jan 2027",
  // Internal record only — the founder wants the site to say "Made in India"
  // and never name the city. Pages use `madeIn`; a test enforces this.
  manufacturingLocation: "Delhi",
  madeIn: "India",
  serviceLocations: ["Delhi NCR", "Bangalore", "Mumbai", "Goa"],
} as const;

// Installation coverage confirmed by the founder (8 Nov 2026): saunas are
// installed anywhere in India; cold plunges only in coldPlungeLaunch.serviceLocations.
export const saunaInstallation = { panIndia: true, label: "across India" } as const;
// Confirmed by the founder (11 Nov 2026): Haven saunas are on sale now (Glacier cold plunges on sale from 1 Jan 2027).
export const saunaAvailability = { availableNow: true, label: "Available now" } as const;

// After-sales commitments — confirmed by the founder (11 Nov 2026).
// Sauna heaters: 10 years of after-sales service = 1-year comprehensive
// warranty, then 9 years of service support with spare parts available
// (parts and labour charged). Sauna woodwork: 6-month warranty against
// workmanship defects, subject to warranty conditions. AMC on every product.
// Cold plunge and red light warranty terms are NOT confirmed — don't add them.
export const afterSales = {
  heaterServiceYears: 10,
  heaterComprehensiveWarrantyYears: 1,
  heaterSupportYears: 9,
  heaterSupportCharges: "parts and labour charged",
  woodworkWorkmanshipMonths: 6,
  amcOnEveryProduct: true,
} as const;

// The Winter Sale — confirmed by the founder (11 Nov 2026): 40% off MRP on
// Haven saunas, heaters and accessories, until 31 December 2026. Terms
// confirmed 16 Nov 2026: the 40% is on the sauna's final MRP only;
// installation & commissioning, shipping/transport and lifting to upper
// floors are not discounted (as per actual; the last two in the customer's
// scope). The pop-up hides itself after `endsAt`; set `active: false` to
// switch it off early.
export const winterSale = {
  active: true,
  name: "The Winter Sale",
  discountPercent: 40,
  appliesTo: "Haven sauna cabins, heaters and accessories",
  endsLabel: "31 December 2026",
  // End of 31 Dec 2026, India time.
  endsAt: "2027-01-01T00:00:00+05:30",
  // Short version for the pop-up / Saunas page; full terms below.
  terms: [
    "Flat 40% off the MRP of your Haven sauna (cabin, heater and accessories), as shown on your quote. Saunas only.",
    "Installation and commissioning are not discounted and are charged as per your quote.",
    "Freight, packaging, shipping, lifting and related charges are extra, as per actuals, in the customer's scope.",
    "Payment: 50% advance to confirm the order (non-refundable), 40% before dispatch, 10% after installation. 18% GST is extra.",
    "Valid on orders confirmed with the 50% advance by 31 December 2026; installation can be scheduled within 6 months of order confirmation.",
    "Cannot be combined with any other offer or discount. Our team confirms the offer on your quote.",
  ],
  termsHref: "/winter-sale",
} as const;

// Full Winter Sale terms — supplied by the founder (16 Nov 2026), with the
// money-back guarantee and token-advance/price-protection clauses removed at
// the founder's request, the project timeline set to 27 days, payment
// 50/40/10, and the 40% limited to saunas. Order window (16 Nov 2026):
// the 50% advance confirms the order (must be by 31 Dec 2026);
// installation within 6 months of confirmation. Also confirmed 16 Nov:
// advance non-refundable; warranty from final handover; dispatch 7–10
// working days; installation 'as per your quote'; no combining offers.
// Legal wording: have a lawyer/CA review before relying on it.
export const winterSaleFullTerms: { title: string; points: string[] }[] = [
  {
    title: "The Offer",
    points: [
      "Flat 40% off the MRP of Haven saunas (cabin, heater and accessories), as shown on your quote. The offer applies to saunas only.",
      "Installation and commissioning are not discounted and are charged as per your quote.",
      "Valid on orders confirmed by 31 December 2026. An order is confirmed when the 50% advance is received.",
      "Installation for a confirmed order can be scheduled within 6 months of order confirmation.",
      "The offer cannot be combined with any other offer or discount.",
      "Prices are MRP; 18% GST is extra.",
    ],
  },
  {
    title: "Payment Terms",
    points: [
      "50% advance payment for order confirmation.",
      "40% before dispatch.",
      "10% after installation.",
      "The 50% advance is non-refundable under any circumstances.",
    ],
  },
  {
    title: "Warranty",
    points: [
      `${afterSales.heaterComprehensiveWarrantyYears}-year comprehensive warranty on the sauna heater and a ${afterSales.woodworkWorkmanshipMonths}-month warranty against workmanship defects on the sauna woodwork, excluding consumables, both starting from the date of final handover.`,
      "10-year customer support assurance for the availability of spares, stock and technical assistance, chargeable as per the applicable service schedule.",
    ],
  },
  {
    title: "Warranty Exclusions",
    points: [
      "No warranty applies to leakage of pipes, fittings, electrical switches, wiring, plumbing accessories or any third-party consumables after installation handover.",
      "Damage arising from improper usage, water quality, power fluctuations, site conditions or unauthorised modifications is excluded from warranty coverage.",
    ],
  },
  {
    title: "Transportation",
    points: ["Freight, packaging, shipping, lifting and related charges are extra, as per actuals, in the customer's scope."],
  },
  {
    title: "Project Timeline",
    points: [
      "Dispatch within 7–10 working days of the 50% advance; the 40% payment is due before dispatch.",
      "On-site work starts within 27 days of receipt of the payment due before dispatch, subject to site readiness and the availability of utilities.",
    ],
  },
  {
    title: "Installation Disclaimer",
    points: [
      "Installation may require drilling, cutting, customisation or modification of existing infrastructure.",
      "While utmost care is taken during installation, the company is not liable for any damage to existing tiles, marble, granite, glass, civil works, pipes, fittings, wiring, fixtures, waterproofing or other incidental elements.",
      "Customers are advised to be present during installation to supervise and verify the completed work.",
    ],
  },
];

export function winterSaleLive(now: number = Date.now()): boolean {
  return winterSale.active && now < Date.parse(winterSale.endsAt);
}

// Glacier line-up confirmed by the founder (8 Nov 2026): only these three
// hero models launched on the coldPlungeLaunch date and are available now.
// Every other Glacier design stays "coming soon" and is offered for custom and premium projects.
export const glacierLaunchModels = ["Glacier Barrel", "Glacier Portable", "Glacier Acrylic"] as const;
export const glacierProjectModels = [
  "Glacier Pro",
  "Glacier Steel",
  "Glacier Signature",
  "Glacier Integrated",
] as const;

export type GlacierLaunchModel = (typeof glacierLaunchModels)[number];

// All VYRO MRPs are exclusive of GST (founder, 11 Nov 2026); GST is shown as
// 18% everywhere (founder, 12 Nov 2026).
export const pricesExcludeGst = true;
export const gstRatePercent = 18;
export const gstNote = "18% GST extra";

// Glacier MRPs confirmed by the founder (8 Nov 2026), in INR. Every launch
// model is sold with the 1HP chiller (mandatory) and installation is included
// in the MRP. Customers can upgrade to the 2HP chiller for faster cooling (see
// externalChillerLaunch.upgradePriceInr). A null priceInr shows "Price on request".
// After changing prices or specs, rebuild the PDF spec sheets (scripts/spec-sheets).
export const glacierLaunchPricing: Record<GlacierLaunchModel, { priceInr: number | null; note: string | null }> = {
  "Glacier Barrel": { priceInr: 217999, note: "Includes 1HP chiller and installation · 18% GST extra" },
  "Glacier Portable": { priceInr: 324999, note: "Includes 1HP chiller and installation · 18% GST extra" },
  "Glacier Acrylic": { priceInr: 377999, note: "Includes 1HP chiller and installation · 18% GST extra" },
};

// Glacier sizes confirmed by the founder (8 Nov 2026).
export const glacierDimensions: Record<GlacierLaunchModel, string> = {
  "Glacier Barrel": "2.5 ft diameter · 30 in deep",
  "Glacier Portable": "5 × 2.5 ft · 30 in deep",
  "Glacier Acrylic": "5 × 2.5 ft · 30 in deep",
};

// Water capacity confirmed as a range across the launch models (not per model).
export const glacierWaterCapacityLitres = { min: 250, max: 350 } as const;

// External chillers: launched with the tubs on the coldPlungeLaunch date and are available now. MRPs for
// the chiller on its own (INR), confirmed by the founder (8 Nov 2026).
export const externalChillerLaunch = {
  launchesWithTubs: true,
  includedWithLaunchModels: 1,
  upgradeOption: 2,
  // Price to upgrade a launch model from the included 1HP to the 2HP chiller.
  upgradePriceInr: 119999,
  standaloneMrpInr: { 1: 177999, 2: 297999 },
} as const;

// External chilling systems only; do not extend these ratings to built-in cooling.
// Minimum temperature confirmed by the founder as 3°C (8 Nov 2026; previously 5°C).
export const externalChillerSpecs = {
  horsepowerOptions: [1, 2],
  minimumTemperatureC: 3,
  electricalPhase: "Single phase",
  wiringOptionsMm2: [2.5, 4],
  drainPoints: 1,
  // Site requirement confirmed by the founder (8 Nov 2026): one water inlet point.
  waterInletPoints: 1,
} as const;

// PLACEHOLDER — capacity, voltage, current draw, filtration, warranty and
// Integrated cooling specifications await manufacturer confirmation.

export const businessTypes = [
  "Gym / Fitness Centre",
  "Hotel / Hospitality",
  "Spa / Wellness Centre",
  "Fitness Studio",
  "Residential Developer",
  "Architect / Interior Designer",
  "Corporate Wellness",
  "Other",
] as const;

export function whatsappLink(message: string): string | null {
  if (!site.whatsappNumber) return null;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
