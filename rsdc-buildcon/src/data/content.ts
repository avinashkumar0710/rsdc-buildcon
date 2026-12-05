export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  image: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "house-construction-cost-bhilai-raipur-2026",
    title: "House Construction Cost in Bhilai & Raipur (2026 Complete Breakdown)",
    category: "Construction Costs",
    readTime: "6 min read",
    publishedAt: "March 2026",
    excerpt:
      "Understand exact per-sq.ft. rates for Civil Work (₹900), Standard Turnkey (₹1,400), and Premium Turnkey (₹1,700) in Chhattisgarh—plus hidden costs to budget for.",
    image: "/images/ongoing-rcc-site.jpg",
    sections: [
      {
        heading: "Current Per-Sq.Ft. Construction Rates in Bhilai, Durg & Raipur",
        paragraphs: [
          "Building an independent home in Bhilai, Durg, or Raipur in 2026 depends primarily on material grade, structural complexity, and whether you opt for Civil-only execution or full Turnkey handover.",
          "For a typical 30' × 40' (1,200 sq.ft.) plot with a G+1 duplex (~2,100 sq.ft. built-up area), homeowners typically invest between ₹29 Lakh and ₹36 Lakh for a ready-to-move Standard Turnkey home.",
        ],
        bullets: [
          "Civil Work Package (~₹900/sq.ft.): RCC structure, brickwork, double-coat external plaster, internal plaster, and concealed pipe chasing.",
          "Standard Turnkey (~₹1,400/sq.ft.): Ready-to-move residence with UltraTech/ACC cement, Fe-550D steel, ₹60/sq.ft. vitrified tiles, Hindware/Cera fixtures, and Asian Paints.",
          "Premium Turnkey (~₹1,700/sq.ft.): Upgraded Tata Tiscon/JSW steel, ₹110/sq.ft. large-format flooring, Teakwood main door, Jaquar/Kohler fittings, and Royale Luxury paint.",
        ],
      },
      {
        heading: "Extra Items Outside Standard Per-Sq.Ft. Packages",
        paragraphs: [
          "Many first-time homeowners get caught off guard when contractors quote an artificially low base rate and add extras mid-project. Always budget separately for site-specific external works:",
        ],
        bullets: [
          "Compound wall & main MS/designer entrance gate (measured per running foot)",
          "Borewell drilling, submersible pump & municipal water connection",
          "Underground sump tank & septic tank (if outside municipal sewerage)",
          "Nagar Nigam / T&CP building permission & electricity meter charges",
        ],
      },
      {
        heading: "How to Prevent Cost Overruns",
        paragraphs: [
          "Lock your complete 2D Vastu floor plan, 3D elevation, structural RCC drawings, and room-by-room material brand sheet BEFORE excavation starts. At RSDC Buildcon, every turnkey contract lists exact brand names and tile/sanitary budgets upfront.",
        ],
      },
    ],
  },
  {
    slug: "east-facing-30x40-vastu-house-plan-guide",
    title: "East-Facing 30×40 Vastu House Plan Guide: Room Placement & Mistakes to Avoid",
    category: "Architecture & Vastu",
    readTime: "5 min read",
    publishedAt: "February 2026",
    excerpt:
      "How to place your entrance, kitchen, master bedroom, staircase, and car parking on a 1,200 sq.ft. East-facing plot for maximum natural light and Vastu harmony.",
    image: "/images/proposed-3d-duplex.jpg",
    sections: [
      {
        heading: "Why East-Facing 30×40 Plots Are Ideal for Indian Duplexes",
        paragraphs: [
          "An East-facing 30' × 40' plot offers abundant cool morning sunlight while shielding front living spaces from harsh western afternoon heat—making it one of the most livable orientations across Central India.",
        ],
        bullets: [
          "Main Entrance: Place in the 3rd or 4th pada from the North-East corner (Ishan zone).",
          "Kitchen: Position strictly in the South-East (Agni corner) facing East while cooking.",
          "Master Bedroom: Place in the South-West (Nairutya corner) for thermal stability and privacy.",
          "Puja Room: Integrate cleanly in the North-East zone without blocking ventilation.",
        ],
      },
      {
        heading: "3 Common Layout Mistakes on 1,200 Sq.Ft. Plots",
        paragraphs: [
          "Even experienced draftsmen sometimes compress critical functional clearances on 30×40 plots:",
        ],
        bullets: [
          "Making the car porch under 9'6\" wide—leaving no room to open car doors comfortably.",
          "Skipping a rear or side OTS (Open-to-Sky) duct, creating dark and humid middle rooms.",
          "Placing the staircase directly in the North-East corner, which adds structural weight to the lightest Vastu zone.",
        ],
      },
    ],
  },
  {
    slug: "civil-vs-turnkey-construction-which-is-better",
    title: "Civil Work vs. Turnkey Home Construction: Which Model Saves More Money?",
    category: "Homeowner Guides",
    readTime: "5 min read",
    publishedAt: "January 2026",
    excerpt:
      "Comparing labor-only, ₹900/sqft Civil Work, and ₹1,400/sqft Turnkey construction across time commitment, quality accountability, and real total cost.",
    image: "/images/actual-completed-duplex.jpg",
    sections: [
      {
        heading: "When ₹900/sqft Civil Work Makes Sense",
        paragraphs: [
          "If you live close to the construction site, have flexible weekday hours, and enjoy hand-picking tiles, marble, sanitaryware, and paint directly from wholesale dealers, a Civil Work contract lets you delegate structural quality while controlling finishing choices yourself.",
        ],
      },
      {
        heading: "Why Busy Families & NRIs Prefer Turnkey Construction",
        paragraphs: [
          "Self-managed finishing often costs 10–15% more than planned due to material wastage, tile/plumbing coordination delays, and retail pricing. With Turnkey execution, RSDC Buildcon handles bulk procurement, contractor sequencing, curing checks, and single-point warranty.",
        ],
        bullets: [
          "Fixed per-sq.ft. rate locked with brand-level material schedule",
          "No finger-pointing between mason, plumber, electrician, and tile installer",
          "Guaranteed timeline with stage-wise quality inspections",
        ],
      },
    ],
  },
  {
    slug: "pre-construction-checklist-chhattisgarh-approvals",
    title: "Pre-Construction Checklist: Building Permissions & Site Prep in Bhilai & Raipur",
    category: "PMC & Approvals",
    readTime: "4 min read",
    publishedAt: "December 2025",
    excerpt:
      "Everything you need ready before breaking ground: T&CP/Nagar Nigam approvals, soil checks, temporary power/water, and structural drawings.",
    image: "/images/hero-villa.jpg",
    sections: [
      {
        heading: "Documents Required Before Excavation",
        paragraphs: [
          "Starting excavation without sanctioned drawings or verified plot boundaries is the #1 cause of costly mid-build stoppages. Prepare these five essentials first:",
        ],
        bullets: [
          "Registered Sale Deed, Khasra/B1 & Diversion Order (if applicable)",
          "Physical plot boundary demarcation verified on-site against registry dimensions",
          "Sanctioned Municipal Corporation / T&CP submission drawings",
          "Complete Structural RCC Drawings (not just a 2D floor plan)",
          "Temporary electricity meter and reliable curing water source (borewell/tanker)",
        ],
      },
    ],
  },
];

export const testimonials = [
  {
    name: "Mrs. Naveeta Dewangan",
    location: "Ganpati Vihar, Borsi, Durg",
    projectType: "Turnkey G+1 Home",
    rating: 5,
    quote:
      "Our house was built exactly like the 3D design approved on paper. Complete transparency in materials, timely updates, and polite supervision from start to handover.",
  },
  {
    name: "Mr. Pawan Deshmukh",
    location: "Risali, Bhilai",
    projectType: "Premium Turnkey Villa",
    rating: 5,
    quote:
      "Rohit ji personally reviews every architectural and structural detail. Unlike local contractors, there were zero hidden charges or compromises on cement and steel brands.",
  },
  {
    name: "Mr. Prashant Poddar",
    location: "Swastik Smart City, Kumhari",
    projectType: "Standard Turnkey Duplex",
    rating: 5,
    quote:
      "We wanted a Vastu-compliant modern duplex with clear stage payments. RSDC Buildcon delivered on schedule and handled all design and site execution smoothly.",
  },
  {
    name: "Mr. Rajeev Verma",
    location: "Online Design Client, Pune",
    projectType: "2D Vastu Plan + 3D Elevation",
    rating: 5,
    quote:
      "Booked our 30×50 East-facing drawing package remotely. Within a week we had crisp Vastu layouts, structural drawings, and a photorealistic elevation that our local builder easily executed.",
  },
];

export const processPhases = [
  {
    step: "01",
    title: "Consultation & Plot Study",
    duration: "Days 1–3",
    summary:
      "We evaluate your plot dimensions, orientation, setback rules, family lifestyle needs, Vastu preferences, and target budget.",
    deliverables: [
      "Physical site visit (Bhilai/Durg/Raipur) or digital plot review (Pan-India)",
      "Feasibility & budget alignment against package rates",
      "Preliminary built-up area & room program",
    ],
  },
  {
    step: "02",
    title: "2D Vastu Design, 3D Elevation & Approvals",
    duration: "Weeks 1–3",
    summary:
      "Iterative floor-plan refinement followed by photorealistic 3D views, structural engineering, and municipal approval drawings.",
    deliverables: [
      "2D Vastu-compliant furniture layout (up to 3 revision rounds)",
      "Day & Night 3D Exterior Elevation renders",
      "Structural RCC, Electrical & Plumbing working drawings + Nagar Nigam submission set",
    ],
  },
  {
    step: "03",
    title: "Excavation, Foundation & Plinth",
    duration: "Months 1–2",
    summary:
      "Set out and excavate the site, prepare PCC, cast footings and columns, then complete plinth beams, compacted fill, DPC, and grade slab as required by the site.",
    deliverables: [
      "Engineer checks center-lines, footing reinforcement, and formwork before concrete pours",
      "Soil-dependent sand or murrum filling is compacted before the plinth/grade slab",
      "Anti-termite treatment and a DPC layer help protect against rising moisture",
    ],
  },
  {
    step: "04",
    title: "RCC Superstructure & Brickwork",
    duration: "Months 3–5",
    summary:
      "Build columns, beams, staircase, and slabs alongside brickwork, lintels, and chajjas, coordinating service sleeves before each concrete pour.",
    deliverables: [
      "Steel, shuttering, and embedded electrical/plumbing routes are checked before casting",
      "Brickwork, lintels, and chajjas are checked for alignment and cured as specified",
      "Slabs receive 10–14 days of water curing, subject to site conditions",
      "Weekly WhatsApp photo/video progress reports",
    ],
  },
  {
    step: "05",
    title: "MEP Concealed Routing & Plastering",
    duration: "Months 6–7",
    summary:
      "Complete concealed electrical and plumbing routes, protect wall chases, waterproof wet areas, and prepare internal and external plaster finishes.",
    deliverables: [
      "Pressure-test concealed plumbing before closing the chases",
      "Chicken mesh at RCC-brick joints and service chases helps reduce cracking",
      "Waterproof bathroom sunken slabs and terrace, then apply internal and external plaster",
    ],
  },
  {
    step: "06",
    title: "Finishing, Inspection & Handover",
    duration: "Months 8–10",
    summary:
      "Install floor and wall finishes, kitchen and staircase work, doors/windows, electrical and sanitary fixtures, then paint, inspect, clean, and hand over.",
    deliverables: [
      "Coordinate tiles, kitchen counter, staircase, doors/windows, railings, switches, lights, fans, and sanitary fixtures",
      "Complete putty, painting, and a pre-handover architectural and MEP snag check",
      "Final site cleaning and handover of available as-built drawings",
      "5-to-10 year structural workmanship warranty certificate",
    ],
  },
];

const constructionStepTitles = [
  "Excavation & sand filling (if black soil)",
  "PCC base for footing",
  "Footing & column casting",
  "Murrum/dust filling (if black soil)",
  "Soil compaction",
  "Plinth beam",
  "Brickwork, murrum filling & grade slab (if required)",
  "DPC to prevent seepage",
  "Column & brickwork",
  "RCC bands in single-brick walls at 3' and 7'",
  "Lintel above doors & windows",
  "Slab shuttering (plywood/metal)",
  "Reinforcement steel and electrical/plumbing pipes",
  "Slab casting",
  "Water curing for 14 days",
  "Electrical conduit in wall",
  "Plumbing pipe in wall",
  "Chicken mesh over pipe chases",
  "Door frame fixing",
  "MS grill in window",
  "MS gate",
  "Internal plaster",
  "Toilet waterproofing",
  "External plaster",
  "Whitewash",
  "Wall tiles in toilet",
  "Kitchen platform & wall tiles",
  "Floor tiles",
  "Granite staircase",
  "Terrace flooring",
  "Wiring",
  "False ceiling",
  "Internal putty",
  "Switchboards, lights & fans",
  "External wall damp proofing",
  "External wall painting",
  "Terrace waterproofing",
  "Doors",
  "Windows",
  "Railing",
  "Sanitary fixtures",
  "Internal painting",
];

export const constructionSteps = constructionStepTitles.map((title, index) => ({
  title,
  image: `/images/construction-steps/step-${String(index + 1).padStart(2, "0")}.jpg`,
}));

export const faqs = [
  {
    question: "Where does RSDC Buildcon offer turnkey construction vs. architectural design?",
    answer:
      "We offer full turnkey construction, civil work, interiors, and PMC locally across Bhilai, Durg, and Raipur (Chhattisgarh), with partner design coordination in Jamshedpur and Jamalpur. Our architectural design services (2D Vastu floor plans, 3D elevations, and structural/MEP drawings) are available online across all of India and for NRI plot owners worldwide.",
  },
  {
    question: "What is included in the ₹900, ₹1,400, and ₹1,700 per sq.ft. construction packages?",
    answer:
      "₹900/sq.ft. covers complete Civil Work (RCC structure, brickwork, plaster, concealed conduits, and waterproofing). ₹1,400/sq.ft. is our Standard Turnkey ready-to-move package using trusted brands (UltraTech/ACC, Fe-550D steel, Hindware/Cera, Finolex, Asian Paints). ₹1,700/sq.ft. is our Premium Turnkey package with Tata Tiscon/JSW steel, Teakwood main door, ₹110/sq.ft. tiles, Jaquar/Kohler fixtures, and Royale Luxury paint. Full specifications are listed on our Packages page.",
  },
  {
    question: "How much do 2D Vastu House Plans and 3D Elevations cost?",
    answer:
      "2D Vastu floor plans start at ₹2/sq.ft. (with a standardized minimum fee of ₹2,000 for plots under 1,000 sq.ft.), delivered within 2–3 working days including up to 3 revision rounds. Combined 2D + 3D Front Elevation packages start at ₹6/sq.ft., and complete architectural + structural + MEP working drawing sets start at ₹12/sq.ft.",
  },
  {
    question: "How are payments structured during turnkey construction?",
    answer:
      "Payments are strictly milestone-linked rather than arbitrary lump sums—typically split across Booking & Design (5%), Foundation & Plinth (15%), Ground Floor Slab (20%), First Floor Slab & Brickwork (20%), Plaster & MEP (15%), Flooring & Woodwork (15%), and Painting & Handover (10%).",
  },
  {
    question: "Do you handle Bhilai/Durg/Raipur Municipal (Nagar Nigam) & T&CP approvals?",
    answer:
      "Yes. We prepare compliant municipal submission drawings and assist homeowners with Nagar Nigam and T&CP building permission workflows as part of our turnkey and PMC engagements. Statutory government fees are paid directly at actuals.",
  },
  {
    question: "Can I track construction progress if I live outside Bhilai or abroad?",
    answer:
      "Absolutely. Several of our turnkey clients live in metro cities or abroad. We share scheduled weekly photo/video logs, steel and concrete stage sign-offs, and video walkthroughs before each billing milestone.",
  },
];

export const youtubeTours = [
  {
    title: "30×40 East-Facing Modern Duplex Walkthrough — Ganpati Vihar, Durg",
    duration: "6:42",
    specs: "2,180 sq.ft. · Standard Turnkey",
    thumbnail: "/images/actual-completed-duplex.jpg",
    url: "https://www.youtube.com/@rsdcbuildcon",
  },
  {
    title: "Luxury 4 BHK Contemporary Villa Night Lighting Tour — Risali, Bhilai",
    duration: "8:15",
    specs: "2,650 sq.ft. · Premium Turnkey",
    thumbnail: "/images/hero-villa.jpg",
    url: "https://www.youtube.com/@rsdcbuildcon",
  },
  {
    title: "Warm Minimalist Living & Modular Kitchen Interior Tour — Raipur",
    duration: "5:28",
    specs: "2,400 sq.ft. · Turnkey Interiors",
    thumbnail: "/images/luxury-interior.jpg",
    url: "https://www.youtube.com/@rsdcbuildcon",
  },
];
