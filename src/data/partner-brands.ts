export type PartnerBrand = {
  name: string;
  logo?: string;
  logoTreatment?: "invert" | "ink";
  wide?: boolean;
};

/** Logo strip — partners & friends horizontal marquee */
export const PARTNER_BRANDS: PartnerBrand[] = [
  // Hosts and sponsors explicitly credited at https://luma.com/fsi7q6dx
  { name: "Aexodus Capital", logo: "/images/partners/aexodus.png", wide: true, logoTreatment: "invert" },
  { name: "Universal AI Services", wide: true },
  { name: "Silicon Valley Bank", logo: "/images/partners/silicon-valley-bank.png", wide: true },
  { name: "Morrison Foerster", logo: "/images/partners/morrison-foerster.png", wide: true, logoTreatment: "ink" },
  { name: "Finix", logo: "/images/partners/finix.png", logoTreatment: "invert" },
  // Co-host credited at https://luma.com/angellaunchjune24hardware
  { name: "Angel Launch" },
  { name: "Actern", logo: "/images/partners/actern.png" },
  { name: "AngelList", logo: "/images/partners/anglelist.png" },
  { name: "Berkeley", logo: "/images/partners/berkeley.png" },
  { name: "CBRE", logo: "/images/partners/cbre.png" },
  { name: "EDC", logo: "/images/partners/edc.png" },
  { name: "Glo", logo: "/images/partners/glo.png" },
  { name: "Harvard", logo: "/images/partners/harvardq.png" },
  { name: "Marvell", logo: "/images/partners/marvelll.png" },
  { name: "MIT", logo: "/images/partners/mit.png" },
  { name: "Salesforce", logo: "/images/partners/salesforce.png" },
  { name: "Stanford", logo: "/images/partners/stanford.png" },
  {
    name: "Stelmakh & Associates LLC",
    logo: "/images/partners/stelmalkh.png",
    wide: true,
  },
  { name: "Three", logo: "/images/partners/three.png" },
];

/** Vertical CTA marquee — who’s in the network */
export const NETWORK_AUDIENCE_MARQUEE = [
  "Family Offices",
  "Angel Investors",
  "VCs",
  "Founders",
  "Builders",
  "Operators",
  "Limited Partners",
  "Corporate Partners",
  "Customers",
  "Growth Teams",
] as const;
