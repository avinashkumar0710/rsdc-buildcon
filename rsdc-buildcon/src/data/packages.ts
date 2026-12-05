export interface PackageSpecRow {
  category: string;
  civil: string;
  standard: string;
  premium: string;
}

export interface ConstructionPackage {
  id: "civil" | "standard" | "premium";
  name: string;
  ratePerSqft: number;
  tagline: string;
  badge?: string;
  idealFor: string;
  highlights: string[];
}

export const constructionPackages: ConstructionPackage[] = [
  {
    id: "civil",
    name: "Civil Work",
    ratePerSqft: 900,
    tagline: "Core RCC structure, brickwork & plaster shell",
    idealFor: "Homeowners who prefer procuring their own finishing materials (tiles, fittings, paint).",
    highlights: [
      "Complete RCC framed structure with Fe-550D TMT steel",
      "Red brick / fly-ash masonry with curing supervision",
      "Internal & external double-coat sand-faced plaster",
      "Concealed electrical & plumbing pipe routing before plaster",
      "Waterproofing for sunken bathroom slabs & terrace",
    ],
  },
  {
    id: "standard",
    name: "Standard Turnkey",
    ratePerSqft: 1400,
    tagline: "Complete ready-to-move home with trusted national brands",
    badge: "Most Popular",
    idealFor: "Families in Bhilai, Durg & Raipur seeking a stress-free, fixed-rate ready-to-move residence.",
    highlights: [
      "2D Vastu floor plan, 3D elevation & structural drawings included",
      "Branded cement (UltraTech / ACC) & ISI Fe-550D steel",
      "Vitrified tile flooring up to ₹60/sqft + Granite staircase",
      "Flush doors with laminate, UPVC/aluminum sliding windows",
      "Hindware/Cera sanitaryware, Finolex wiring & Asian Paints Tractor/Apcolite",
    ],
  },
  {
    id: "premium",
    name: "Premium Turnkey",
    ratePerSqft: 1700,
    tagline: "Elevated finishes, luxury fittings & designer detailing",
    idealFor: "Discerning homeowners wanting upscale stone, teakwood main doors, and top-tier fixtures.",
    highlights: [
      "Full architectural, structural, MEP & 3D interior layout drawings",
      "Tata Tiscon / JSW Neosteel + UltraTech OPC/PPC cement",
      "Large-format vitrified / Italian-finish tiles up to ₹110/sqft",
      "Solid Burma/Indian Teak main door + toughened glass balcony railings",
      "Jaquar / Kohler fittings, Legrand modular switches & Royale Luxury paint",
    ],
  },
];

export const packageSpecificationMatrix: PackageSpecRow[] = [
  {
    category: "Design & Drawings",
    civil: "Basic 2D Layout & Structural Working Drawings",
    standard: "2D Vastu Floor Plan, 3D Front Elevation, Structural & MEP Drawings",
    premium: "Complete 2D Vastu, 3D Elevation, Structural, Electrical, Plumbing & Interior Furniture Layout",
  },
  {
    category: "Structure, Steel & Cement",
    civil: "M20/M25 RCC, ISI Fe-550D Steel (Kamdhenu/Jindal), Ultratech/ACC Cement, 9\" Outer & 4.5\" Inner Walls",
    standard: "M20/M25 RCC, Jindal Panther / Equivalent Fe-550D Steel, UltraTech / ACC Cement, Anti-Termite Treatment",
    premium: "M25 RCC Design Mix, Tata Tiscon / JSW Neosteel Fe-550D, UltraTech Premium Cement, Chemical Waterproofing",
  },
  {
    category: "Kitchen",
    civil: "RCC Kitchen Slab Platform & Wall Plaster Ready",
    standard: "Black Granite Countertop, Ceramic Dado Tiles (2ft, up to ₹50/sqft), SS Sink (₹4,500), Provision for Chimney & RO",
    premium: "Premium Quartz / Granite Countertop, Designer Dado Tiles (up to ₹85/sqft), Carysil/Futura Sink (₹9,000), Jaquar Mixer",
  },
  {
    category: "Bathrooms & Sanitaryware",
    civil: "Sunken Slab Waterproofing & Concealed CPVC/UPVC Piping",
    standard: "Anti-Skid Floor & 7ft Wall Tiles (up to ₹50/sqft), Cera / Hindware Sanitary & CP Fittings (₹25,000/bath)",
    premium: "Designer Anti-Skid & Full-Height Tiles (up to ₹85/sqft), Jaquar / Kohler Wall-Hung WC & Diverters (₹55,000/bath)",
  },
  {
    category: "Doors & Windows",
    civil: "Chaukhat (Door Frame) Fixing Only — Frames Supplied by Owner",
    standard: "Sal Wood Main Frame + Veneer Flush Door, WPC Bath Doors, 3-Track Powder-Coated Aluminum Windows with MS Grill",
    premium: "Solid Teakwood Main Door & Frame, Laminated Hardwood Internal Doors, Branded UPVC Windows with Toughened Glass",
  },
  {
    category: "Flooring & Staircase",
    civil: "IPS Leveling Floor Base Ready for Tile Laying",
    standard: "Double-Charged Vitrified Tiles (up to ₹60/sqft), Granite Staircase with SS 304 Railing, Parking Anti-Skid Tiles",
    premium: "Large-Format GVT / Marble-Look Tiles (up to ₹110/sqft), Flamed Granite Staircase with Toughened Glass + SS Railing",
  },
  {
    category: "Electrical & Plumbing",
    civil: "Concealed PVC Conduits & Pipe Chasing Only (No Wires/Switches)",
    standard: "Finolex / Polycab FR Wires, Anchor Roma / Schneider Modular Switches, Ashirvad / Astral CPVC Pipes, 1000L Overhead Tank",
    premium: "Polycab / Havells FRLS Wires, Legrand Myrius / Schneider Switches, Astral/Ashirvad Pipes, Solar Heater Provision + 2000L Tank",
  },
  {
    category: "Painting & Exterior Finish",
    civil: "Double-Coat External Sand-Faced Plaster & Single-Coat Internal Plaster",
    standard: "2-Coat Birla/JK Putty, Primer + Asian Paints Tractor Emulsion (Interior) & Apex Weatherproof (Exterior)",
    premium: "2-Coat Birla Putty, Primer + Asian Paints Royale Luxury Emulsion (Interior) & Apex Ultima / Texture Highlight (Exterior)",
  },
  {
    category: "Warranty & Exclusions",
    civil: "5-Year Structural Workmanship Warranty · Excludes Compound Wall, Sump, Borewell & Govt Fees",
    standard: "5-Year Structural + 1-Year Finishing Warranty · Excludes Compound Wall, Borewell, Lift & Govt Approval Fees",
    premium: "10-Year Structural + 2-Year Finishing & Waterproofing Warranty · Excludes Borewell, Lift & Statutory Fees",
  },
];

export const designOnlyPackages = [
  {
    name: "2D Vastu Floor Plan",
    price: "₹2 / sq.ft.",
    minFee: "Minimum Fee: ₹2,000",
    turnaround: "2–3 Working Days",
    deliverables: [
      "Vastu-compliant 2D floor plan with furniture layout",
      "Room dimensions, door/window schedule & column hints",
      "Up to 3 rounds of revisions until satisfied",
      "Print-ready PDF + CAD scale sheet",
    ],
  },
  {
    name: "2D Plan + 3D Front Elevation",
    price: "₹6 / sq.ft.",
    minFee: "Minimum Fee: ₹6,000",
    turnaround: "5–7 Working Days",
    featured: true,
    deliverables: [
      "Everything in 2D Vastu Floor Plan",
      "Photorealistic 3D Day & Night Front Elevation renders",
      "Exterior material, texture & lighting specification sheet",
      "Elevation working dimensions for site mason",
    ],
  },
  {
    name: "Complete Architectural & Working Set",
    price: "₹12 / sq.ft.",
    minFee: "Minimum Fee: ₹12,000",
    turnaround: "10–14 Working Days",
    deliverables: [
      "2D Vastu Floor Plan + 3D Exterior Elevation",
      "Complete Structural RCC Drawings (Footing, Column, Beam, Slab)",
      "Electrical & Plumbing Layout Drawings",
      "Door/Window Schedule, Staircase Detail & Section Drawings",
    ],
  },
];

export const materialPartners = [
  "UltraTech Cement",
  "Tata Tiscon",
  "JSW Neosteel",
  "Asian Paints",
  "Jaquar",
  "Hindware",
  "Finolex Cables",
  "Ashirvad Pipes",
  "Kajaria Tiles",
  "Legrand",
];
