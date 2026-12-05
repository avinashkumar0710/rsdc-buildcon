export interface OfficeLocation {
  slug: string;
  city: string;
  state: string;
  role: "Headquarters" | "Regional Office" | "Partner Studio";
  address: string;
  phone: string;
  phoneHref: string;
  mapQuery: string;
  serviceRadius: string;
  localSummary: string;
  highlights: string[];
  popularAreas: string[];
}

export const siteConfig = {
  brandName: "RSDC Buildcon",
  legalName: "RSDC Buildcon Pvt. Ltd.",
  tagline: "Architectural Design & Turnkey Home Construction",
  foundedYear: 2014,
  yearsExperience: "12+",
  founder: {
    name: "Rohit Singh",
    title: "Principal Architect & Founder",
    experience: "12+ Years in Residential & Commercial Architecture",
    bio: "Founded RSDC Buildcon in 2014 with a clear promise: combine disciplined architectural engineering with complete pricing transparency so homeowners never face hidden cost escalations or execution compromises.",
    credentials: [
      "Architectural Planning & Vastu Specialist",
      "200+ Residential & Commercial Designs Delivered",
      "15+ End-to-End Turnkey Homes Executed in Chhattisgarh",
    ],
  },
  contact: {
    phoneDisplay: "+91 90981 19556",
    phoneRaw: "919098119556",
    phoneHref: "tel:+919098119556",
    email: "rsdcbuildcon@zohomail.in",
    emailHref: "mailto:rsdcbuildcon@zohomail.in",
    hours: "Mon – Sat: 10:00 AM – 7:00 PM IST",
    hqAddress: "Indira Nagar, Kushwaha Bhawan, Supela, Bhilai, Chhattisgarh 490023",
  },
  stats: [
    { value: "2014", label: "Established" },
    { value: "12+", label: "Years Experience" },
    { value: "200+", label: "Designs Delivered" },
    { value: "15+", label: "Turnkey Homes" },
  ],
  socials: {
    youtube: "https://www.youtube.com/@rsdcbuildcon",
    instagram: "https://www.instagram.com/rsdcbuildcon",
    facebook: "https://www.facebook.com/rsdcbuildcon",
    googleReviews: "https://g.page/RSDC_bhilai",
  },
  url: "https://www.rsdcbuildcon.com",
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const officeLocations: OfficeLocation[] = [
  {
    slug: "bhilai",
    city: "Bhilai",
    state: "Chhattisgarh",
    role: "Headquarters",
    address: "Indira Nagar, Kushwaha Bhawan, Supela, Bhilai, Chhattisgarh 490023",
    phone: "+91 90981 19556",
    phoneHref: "tel:+919098119556",
    mapQuery: "https://www.google.com/maps/search/?api=1&query=Indira+Nagar+Supela+Bhilai+Chhattisgarh+490023",
    serviceRadius: "Bhilai, Risali, Junwani, Smriti Nagar, Kohka, Nehru Nagar, Khapri & Singapore City",
    localSummary:
      "Our flagship architectural studio and turnkey construction headquarters serving homeowners across Bhilai with fixed-rate civil, standard, and premium packages, municipal approvals, and daily site supervision.",
    highlights: [
      "Direct Principal Architect consultations at our Supela studio",
      "Dedicated local site engineers for daily RCC & finishing checks",
      "End-to-end Bhilai Municipal Corporation building permission support",
    ],
    popularAreas: ["Risali", "Smriti Nagar", "Junwani", "Shanti Nagar", "Singapore City", "Farid Nagar", "Khapri"],
  },
  {
    slug: "durg",
    city: "Durg",
    state: "Chhattisgarh",
    role: "Regional Office",
    address: "Serving Durg via Supela HQ — Dedicated On-Site Supervision Team across Borsi & Padmanabhpur",
    phone: "+91 90981 19556",
    phoneHref: "tel:+919098119556",
    mapQuery: "https://www.google.com/maps/search/?api=1&query=Borsi+Durg+Chhattisgarh",
    serviceRadius: "Ganpati Vihar, Borsi, Padmanabhpur, Pulgaon, Adarsh Nagar & Potiyakala",
    localSummary:
      "Trusted turnkey home builder and architect for residential plots across Durg. Multiple completed and ongoing duplex homes in Ganpati Vihar, Borsi, and surrounding layouts.",
    highlights: [
      "Multiple completed and ongoing turnkey villas in Ganpati Vihar, Borsi",
      "Fixed milestone billing with zero hidden material markups",
      "T&CP and Durg Municipal approval drawing packages",
    ],
    popularAreas: ["Ganpati Vihar", "Borsi", "Padmanabhpur", "Adarsh Nagar", "Pulgaon", "Potiyakala"],
  },
  {
    slug: "raipur",
    city: "Raipur",
    state: "Chhattisgarh",
    role: "Regional Office",
    address: "Raipur Partner Desk — Serving Sejbahar, Bhatagaon, Naya Raipur & Shankar Nagar",
    phone: "+91 83050 07119",
    phoneHref: "tel:+918305007119",
    mapQuery: "https://www.google.com/maps/search/?api=1&query=Sejbahar+Raipur+Chhattisgarh",
    serviceRadius: "Golf Green Sejbahar, Bhatagaon, Naya Raipur, Kumhari, Kamal Vihar & Shankar Nagar",
    localSummary:
      "Full-service residential architecture, luxury interiors, commercial building design, and turnkey execution across Raipur and Naya Raipur.",
    highlights: [
      "Completed luxury residences in Golf Green Sejbahar & Swastik Smart City",
      "Commercial architectural experience including hospital projects in Naya Raipur",
      "Turnkey interior design & modular execution team",
    ],
    popularAreas: ["Golf Green Sejbahar", "Bhatagaon", "Naya Raipur", "Kamal Vihar", "Kumhari", "Shankar Nagar"],
  },
  {
    slug: "jamshedpur",
    city: "Jamshedpur",
    state: "Jharkhand",
    role: "Partner Studio",
    address: "Jamshedpur Associate Office — Architectural Design & PMC Coordination",
    phone: "+91 70049 32847",
    phoneHref: "tel:+917004932847",
    mapQuery: "https://www.google.com/maps/search/?api=1&query=Jamshedpur+Jharkhand",
    serviceRadius: "Bistupur, Sonari, Kadma, Mango, Adityapur & Telco",
    localSummary:
      "Partner architectural consultation, Vastu house planning, 3D elevation design, and construction management advisory for residential plots in Jamshedpur.",
    highlights: [
      "Local plot measurement & requirement coordination",
      "Complete 2D Vastu + 3D + Structural drawing sets",
      "Contractor supervision and BOQ review guidance",
    ],
    popularAreas: ["Bistupur", "Sonari", "Kadma", "Adityapur", "Mango"],
  },
  {
    slug: "jamalpur",
    city: "Jamalpur",
    state: "Bihar",
    role: "Partner Studio",
    address: "Jamalpur Associate Office — Architectural Planning & Site Advisory",
    phone: "+91 81308 25721",
    phoneHref: "tel:+918130825721",
    mapQuery: "https://www.google.com/maps/search/?api=1&query=Jamalpur+Munger+Bihar",
    serviceRadius: "Jamalpur, Munger & nearby residential townships",
    localSummary:
      "Regional architectural design desk providing custom Vastu floor plans, 3D exterior elevations, structural detailing, and material estimation in Jamalpur and Munger.",
    highlights: [
      "Affordable ₹2/sqft custom Vastu floor plan services",
      "Earthquake-resistant RCC structural detailing",
      "Periodic site guidance for independent homeowners",
    ],
    popularAreas: ["Jamalpur", "Munger", "Bariarpur", "Dharhara"],
  },
];

export const navLinks = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "All Services Overview",
        href: "/services",
        desc: "Compare Architecture, Turnkey Construction, Interiors & PMC",
      },
      {
        label: "Architectural Design",
        href: "/services/architecture",
        desc: "2D Vastu plans, 3D elevations & working drawings (Pan-India)",
      },
      {
        label: "Turnkey Construction",
        href: "/services/construction",
        desc: "End-to-end civil & turnkey home building in Bhilai, Durg & Raipur",
      },
      {
        label: "Interior Design",
        href: "/services/interior",
        desc: "Bespoke residential & modular interiors with turnkey execution",
      },
      {
        label: "Project Management (PMC)",
        href: "/services/project-management",
        desc: "Approvals, material procurement & independent contractor supervision",
      },
    ],
  },
  { label: "Packages", href: "/packages" },
  { label: "Projects", href: "/projects" },
  { label: "House Plans", href: "/house-plans" },
  { label: "Calculator", href: "/cost-calculator" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
