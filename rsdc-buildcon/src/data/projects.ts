export type ProjectCategory =
  | "completed-turnkey"
  | "ongoing"
  | "residential"
  | "interior"
  | "commercial"
  | "farm-house";

export interface ProjectItem {
  slug: string;
  title: string;
  clientName?: string;
  location: string;
  citySlug: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: "Completed" | "Ongoing" | "Design Delivered";
  completionYear?: string;
  plotSize?: string;
  builtUpArea?: string;
  floors?: string;
  packageTier?: string;
  duration?: string;
  image: string;
  proposedRender?: string;
  actualPhoto?: string;
  ongoingStage?: number; // 1..5
  ongoingStageLabel?: string;
  expectedHandover?: string;
  summary: string;
  highlights: string[];
  clientQuote?: {
    text: string;
    author: string;
  };
}

export const ONGOING_STAGES = [
  "Excavation",
  "Plinth",
  "Structure & Slab",
  "MEP & Plaster",
  "Finishing",
];

export const projects: ProjectItem[] = [
  {
    slug: "naveeta-dewangan-residence",
    title: "Mrs. Naveeta Dewangan Residence",
    clientName: "Mrs. Naveeta Dewangan",
    location: "Ganpati Vihar, Borsi, Durg",
    citySlug: "durg",
    category: "completed-turnkey",
    categoryLabel: "Completed Turnkey",
    status: "Completed",
    completionYear: "2026",
    plotSize: "30' × 40' (1,200 sq.ft.)",
    builtUpArea: "2,180 sq.ft.",
    floors: "G+1 Duplex",
    packageTier: "Standard Turnkey (₹1,400/sqft)",
    duration: "10 Months",
    image: "/images/projects/naveeta-dewangan-live.jpg",
    summary:
      "End-to-end architectural design and turnkey execution in Ganpati Vihar, Borsi. Delivered faithful to the approved 3D elevation with clean wood-slat accents, dark stone cladding, and transparent milestone billing.",
    highlights: [
      "Exact execution fidelity between proposed 3D elevation and finished home",
      "100% Vastu-compliant 4 BHK layout with covered car portico",
      "Delivered on fixed package budget with zero surprise escalations",
      "Toughened glass balcony railings & weatherproof exterior texture finish",
    ],
    clientQuote: {
      text: "From the very first 2D Vastu layout to final handover, Rohit ji and the RSDC site team delivered exactly what was promised in the 3D render.",
      author: "Mrs. Naveeta Dewangan, Ganpati Vihar, Durg",
    },
  },
  {
    slug: "risali-contemporary-villa",
    title: "Two-Story Residence for Dr. Pawan Deshmukh",
    clientName: "Dr. Pawan Deshmukh",
    location: "Risali, Bhilai",
    citySlug: "bhilai",
    category: "completed-turnkey",
    categoryLabel: "Completed Turnkey",
    status: "Completed",
    completionYear: "2025",
    plotSize: "30' × 50' (1,500 sq.ft.)",
    builtUpArea: "2,650 sq.ft.",
    floors: "G+1 Duplex",
    packageTier: "Premium Turnkey (₹1,700/sqft)",
    duration: "11 Months",
    image: "/images/projects/pawan-deshmukh-live.jpg",
    summary:
      "Premium turnkey duplex in Risali featuring warm architectural dusk lighting, teakwood main entrance, double-height foyer, and Italian-finish vitrified flooring.",
    highlights: [
      "Tata Tiscon Fe-550D steel & UltraTech M25 concrete structure",
      "Jaquar sanitary fittings and Legrand modular electrical fixtures",
      "Warm cove-lit cantilevered balcony & landscaped driveway",
    ],
    clientQuote: {
      text: "Clear stage-wise billing and regular WhatsApp photo updates gave our family complete peace of mind throughout construction.",
      author: "Dr. Pawan Deshmukh, Risali, Bhilai",
    },
  },
  {
    slug: "golf-green-sejbahar-residence",
    title: "Golf Green Luxury Duplex",
    clientName: "Mr. Tejpal Singh",
    location: "Golf Green, Sejbahar, Raipur",
    citySlug: "raipur",
    category: "completed-turnkey",
    categoryLabel: "Completed Turnkey",
    status: "Completed",
    completionYear: "2025",
    plotSize: "35' × 50' (1,750 sq.ft.)",
    builtUpArea: "3,100 sq.ft.",
    floors: "G+1 Villa",
    packageTier: "Premium Turnkey + Interiors",
    duration: "12 Months",
    image: "/images/projects/golf-green-live.jpg",
    proposedRender: "/images/proposed-3d-duplex.jpg",
    actualPhoto: "/images/projects/golf-green-live.jpg",
    summary:
      "Full architectural, turnkey construction, and bespoke interior execution in Golf Green, Raipur—blending warm oak paneling with expansive sunlit living spaces.",
    highlights: [
      "Single-point accountability across architecture, civil work, and interiors",
      "Custom modular kitchen, fluted wall paneling & concealed cove lighting",
      "Thermal-insulated terrace waterproofing for Raipur summers",
    ],
  },
  {
    slug: "shanti-nagar-family-home",
    title: "Modern Residence for Ms. Kanta Thakur",
    clientName: "Ms. Kanta Thakur",
    location: "Kumhari",
    citySlug: "raipur",
    category: "completed-turnkey",
    categoryLabel: "Completed Turnkey",
    status: "Completed",
    completionYear: "2024",
    plotSize: "25' × 40' (1,000 sq.ft.)",
    builtUpArea: "1,850 sq.ft.",
    floors: "G+1",
    packageTier: "Standard Turnkey (₹1,400/sqft)",
    duration: "9 Months",
    image: "/images/projects/kanta-thakur-live.jpg",
    summary: "Modern residential project for Ms. Kanta Thakur in Kumhari.",
    highlights: [
      "Zero wasted space with generous 14'×18' living-dining hall",
      "Completed in 9 months under fixed turnkey schedule",
      "Low-maintenance exterior stone & weatherproof paint palette",
    ],
  },
  {
    slug: "swastik-smart-city-kumhari",
    title: "Modern Residence for Mr. Prashant Poddar",
    clientName: "Mr. Prashant Poddar",
    location: "Bhilai",
    citySlug: "bhilai",
    category: "completed-turnkey",
    categoryLabel: "Completed Turnkey",
    status: "Completed",
    completionYear: "2024",
    plotSize: "30' × 45' (1,350 sq.ft.)",
    builtUpArea: "2,320 sq.ft.",
    floors: "G+1",
    packageTier: "Standard Turnkey (₹1,400/sqft)",
    duration: "10 Months",
    image: "/images/projects/prashant-poddar-live.jpg",
    summary: "A modern residential project for Mr. Prashant Poddar in Bhilai.",
    highlights: [
      "Complete municipal & township design approvals handled in-house",
      "Granite staircase with SS 304 railing and skylight shaft",
      "Anti-termite soil treatment and dual-coat external plaster",
    ],
  },
  {
    slug: "sandeep",
    title: "Modern Villa of Mr. Sandeep",
    clientName: "Mr. Sandeep",
    location: "Risali, Bhilai",
    citySlug: "bhilai",
    category: "completed-turnkey",
    categoryLabel: "Completed Turnkey",
    status: "Completed",
    image: "/images/projects/sandeep-live.jpg",
    summary: "Modern villa project for Mr. Sandeep in Risali, Bhilai.",
    highlights: [],
  },
  {
    slug: "abhisekh",
    title: "Modern Luxury Residence for Mr. Abhisekh Chhatoraj",
    clientName: "Mr. Abhisekh Chhatoraj",
    location: "Raipur",
    citySlug: "raipur",
    category: "completed-turnkey",
    categoryLabel: "Completed Turnkey",
    status: "Completed",
    image: "/images/projects/abhisekh-live.jpg",
    summary: "Modern luxury residence project for Mr. Abhisekh Chhatoraj in Raipur.",
    highlights: [],
  },
  {
    slug: "g-malik",
    title: "Residence of Mr. G. Malik",
    clientName: "Mr. G. Malik",
    location: "Puri",
    citySlug: "puri",
    category: "completed-turnkey",
    categoryLabel: "Completed Turnkey",
    status: "Completed",
    image: "/images/projects/g-malik-live.jpg",
    summary: "Residential project for Mr. G. Malik in Puri.",
    highlights: [],
  },
  {
    slug: "khapri-bhilai-ongoing-site",
    title: "Khapri G+1 Turnkey Residence",
    location: "Khapri, Bhilai",
    citySlug: "bhilai",
    category: "ongoing",
    categoryLabel: "Ongoing Construction",
    status: "Ongoing",
    completionYear: "2026",
    plotSize: "30' × 40' (1,200 sq.ft.)",
    builtUpArea: "2,100 sq.ft.",
    floors: "G+1",
    packageTier: "Standard Turnkey",
    ongoingStage: 3,
    ongoingStageLabel: "Structure & First-Floor Slab",
    expectedHandover: "Q4 2026",
    image: "/images/projects/ongoing-khapri-live.jpg",
    summary:
      "Active turnkey residential build in Khapri, Bhilai. Ground-floor brickwork completed and first-floor RCC slab reinforcement & formwork underway under daily engineer supervision.",
    highlights: [
      "Neat site logistics with covered cement storage & cured brickwork",
      "Fe-550D steel reinforcement checked against structural drawings prior to pour",
      "Weekly WhatsApp milestone photo reports delivered to homeowner",
    ],
  },
  {
    slug: "bhatagaon-raipur-ongoing-site",
    title: "Bhatagaon Duplex Construction",
    location: "Bhatagaon, Raipur",
    citySlug: "raipur",
    category: "ongoing",
    categoryLabel: "Ongoing Construction",
    status: "Ongoing",
    completionYear: "2026",
    plotSize: "25' × 50' (1,250 sq.ft.)",
    builtUpArea: "2,250 sq.ft.",
    floors: "G+1",
    packageTier: "Premium Turnkey",
    ongoingStage: 4,
    ongoingStageLabel: "MEP Conduit & Plastering",
    expectedHandover: "Q3 2026",
    image: "/images/projects/ongoing-bhatagaon-live.jpg",
    summary:
      "Active premium turnkey build in Bhatagaon, Raipur. Concealed electrical/plumbing chasing with chicken mesh reinforcement and internal plastering in progress.",
    highlights: [
      "Pressure-tested Ashirvad CPVC concealed plumbing lines",
      "Chicken mesh reinforcement over all electrical & plumbing chases to prevent cracks",
      "Scheduled for tile laying and woodwork next month",
    ],
  },
  {
    slug: "singapore-city-bhilai-ongoing",
    title: "Singapore City Turnkey Home",
    location: "Singapore City, Bhilai",
    citySlug: "bhilai",
    category: "ongoing",
    categoryLabel: "Ongoing Construction",
    status: "Ongoing",
    completionYear: "2026",
    plotSize: "30' × 50' (1,500 sq.ft.)",
    builtUpArea: "2,600 sq.ft.",
    floors: "G+1",
    packageTier: "Premium Turnkey",
    ongoingStage: 2,
    ongoingStageLabel: "Plinth Beam & Soil Compaction",
    expectedHandover: "Q1 2027",
    image: "/images/projects/ongoing-singapore-city-live.jpg",
    summary:
      "New turnkey duplex underway in Singapore City, Bhilai. Footings, plinth beams, anti-termite treatment, and murrum filling with compaction completed.",
    highlights: [
      "Soil-tested isolated RCC footings with M25 concrete",
      "Complete anti-termite barrier applied at plinth stage",
      "Dedicated site supervisor stationed for daily quality logs",
    ],
  },
  {
    slug: "naya-raipur-multi-specialty-hospital",
    title: "Multi-Specialty Hospital & Medical Center",
    location: "Naya Raipur, Chhattisgarh",
    citySlug: "raipur",
    category: "commercial",
    categoryLabel: "Commercial Architecture",
    status: "Design Delivered",
    completionYear: "2025",
    plotSize: "12,000 sq.ft.",
    builtUpArea: "34,000 sq.ft.",
    floors: "G+4",
    image: "/images/commercial-render.jpg",
    summary:
      "Contemporary commercial healthcare architecture in Naya Raipur featuring travertine cladding, vertical bronze solar fins, patient-centric circulation, and compliant fire/ambulance zones.",
    highlights: [
      "Double-height sunlit reception atrium reducing clinical anxiety",
      "Passive bronze louver shading cutting HVAC cooling loads",
      "Code-compliant ramps, stretcher lift cores, and OPD/IPD zoning",
    ],
  },
  {
    slug: "raipur-warm-minimalist-interiors",
    title: "Warm Minimalist Duplex Interiors",
    location: "Shankar Nagar, Raipur",
    citySlug: "raipur",
    category: "interior",
    categoryLabel: "Turnkey Interiors",
    status: "Completed",
    completionYear: "2025",
    plotSize: "2,400 sq.ft. Interior",
    builtUpArea: "2,400 sq.ft.",
    floors: "Duplex Interior",
    duration: "4 Months",
    image: "/images/luxury-interior.jpg",
    summary:
      "End-to-end turnkey interior execution pairing fluted warm oak wall paneling, cream Italian marble floors, brushed brass accents, and soft concealed cove lighting.",
    highlights: [
      "Factory-finished modular kitchen with Hettich hardware",
      "Acoustic fluted wood TV feature wall & integrated storage",
      "Layered warm lighting design across living, dining, and bedrooms",
    ],
  },
  {
    slug: "durg-outskirts-courtyard-farmhouse",
    title: "Pavilion Courtyard Weekend Farmhouse",
    location: "Durg – Rajnandgaon Highway",
    citySlug: "durg",
    category: "farm-house",
    categoryLabel: "Farm House",
    status: "Design Delivered",
    completionYear: "2025",
    plotSize: "18,000 sq.ft. Estate",
    builtUpArea: "3,400 sq.ft.",
    floors: "Single Pavilion",
    image: "/images/farmhouse-render.jpg",
    summary:
      "Serene single-story weekend retreat combining pitched timber-lined roofs, local rough-hewn stone walls, deep shaded verandahs, and a reflection plunge pool.",
    highlights: [
      "Natural stone thermal mass paired with wide shaded sit-out decks",
      "Seamless indoor-outdoor living overlooking reflection pool & palm grove",
      "Rainwater harvesting & solar-ready pitched roof design",
    ],
  },
];
