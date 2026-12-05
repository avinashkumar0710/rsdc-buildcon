# RSDC Buildcon — Complete Website Redesign Blueprint

> [!NOTE]
> **Goal:** Transform `rsdcbuildcon.com` from a DIY Google Sites brochure into a fast, conversion-focused **Architectural Studio & Precision Turnkey Construction** web platform that seamlessly converts both **local turnkey clients (Bhilai, Durg, Raipur)** and **pan-India/global architectural design clients**.

---

## 1. Strategic Positioning & Dual-Funnel Architecture

Every page in the redesigned website must clearly serve RSDC Buildcon's two core revenue streams without confusing visitors:

1. **Local Execution Funnel (Bhilai · Durg · Raipur + Partner Cities):**
   - Turnkey House Construction (`₹900` Civil / `₹1,400` Standard / `₹1,700` Premium per sq.ft.)
   - Turnkey Interior Design
   - Project Management Consultancy (PMC — Approvals, Materials, Contractor Supervision)
   - *Primary Conversion Goal:* Cost Calculator → Book Free Site Visit / Get Detailed BOQ via WhatsApp or Call.
2. **Pan-India / Global Design Funnel (Remote):**
   - 2D Vastu Floor Plans (`₹2/sqft`), 3D Front Elevations, Working, Structural, Electrical & Plumbing Drawings
   - Ready-to-Customize House Plan Catalog (by plot size & facing)
   - *Primary Conversion Goal:* Browse/Filter House Plans → Preview Sample Drawing Set → Request Custom Plan on WhatsApp / Quote Form.

---

## 2. Recommended Tech Stack & Infrastructure

| Layer | Recommended Choice | Why |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js (App Router) + TypeScript** | Server-side rendering / static generation for top Google SEO, fast page transitions, and dynamic routes (`/projects/[slug]`, `/house-plans/[slug]`, `/locations/[city]`). |
| **Styling & UI** | **Tailwind CSS + Lucide Icons** | Consistent design tokens, mobile-first responsiveness, clean unified stroke iconography (replacing clipart/USD icons). |
| **Content Management (CMS)** | **Sanity CMS** (or Markdown/JSON initially, scaling to Sanity) | Allows Rohit Singh's team to add new Projects, Ongoing Sites, House Plans, Package Rates, and Blog Posts without touching code. |
| **Forms & Lead Routing** | **React Hook Form + Zod + Resend/Webhook + WhatsApp Deep-Link** | Instant form validation, email/CRM/Google Sheets notification to the sales team, plus instant WhatsApp handoff with pre-filled project specs. |
| **Media & Video** | **Next/Image (`WebP/AVIF`) + Lazy YouTube Facades** | Eliminates slow iframe loads, enforces consistent aspect ratios, and keeps Core Web Vitals green. |
| **Hosting & SEO** | **Vercel / Cloudflare Pages + Automatic Sitemap + 301 Redirects** | Sub-second global CDN, SSL, zero Google Sites branding, full technical SEO & JSON-LD control. |

---

## 3. Visual Identity & Design System

Move away from bright yellow/red poster graphics and default Google Sites beige toward an **Editorial Architectural Aesthetic**:

### Color Palette
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `bg-canvas` | `#FAF8F5` | Warm Alabaster primary page background |
| `bg-surface` | `#FFFFFF` | Cards, calculator panels, modals |
| `bg-dark` | `#16191D` | Deep Charcoal Slate for hero overlays, dark showcase bands, and footer |
| `brand-accent` | `#B88A44` | Architectural Warm Brass/Gold for primary CTAs, active tabs, and highlights |
| `brand-accent-hover` | `#9E7334` | Hover/active state for primary buttons |
| `text-primary` | `#181A1F` | Headings and high-contrast primary copy |
| `text-muted` | `#5C6370` | Secondary labels, specs, and metadata |
| `status-success` | `#2D6A4F` | Completed badges, verified Google review badges, included checkmarks |

### Typography & Imagery Rules
- **Display / Headings:** `Plus Jakarta Sans` or `Outfit` (SemiBold / Bold, tight tracking).
- **Body & UI:** `Inter` with `font-variant-numeric: tabular-nums` for prices (`₹1,400/sqft`), plot dimensions (`30' × 50'`), and calculator totals.
- **Photography Standards:**
  - Standardized card aspect ratios (`4:3` for projects/plans, `16:9` for videos/hero).
  - Consistent subtle bottom-right `RSDC Buildcon` watermark across all 3D renders.
  - Replace all stock clipart (USD `$` icon, shipping box, AI portrait) with Lucide stroke icons and real team/site photography.
  - Replace the founder's parked-car photo with a clean architectural studio or blueprint/site portrait.

---

## 4. New Information Architecture & Sitemap

```mermaid
flowchart TD
    Home["/ Home"] --> Services["/services"]
    Home --> Packages["/packages"]
    Home --> Calculator["/cost-calculator"]
    Home --> Projects["/projects"]
    Home --> Plans["/house-plans"]
    Home --> About["/about"]
    Home --> Contact["/contact"]
    Home --> Blogs["/blogs"]

    Services --> Arch["/services/architecture"]
    Services --> Const["/services/construction"]
    Services --> Int["/services/interior"]
    Services --> PMC["/services/project-management"]

    Projects --> ProjDetail["/projects/[slug] (Case Study + 3D vs Actual)"]
    Plans --> PlanDetail["/house-plans/[slug] (Plot Detail + Customize)"]
    Blogs --> BlogPost["/blogs/[slug]"]
    Contact --> Locations["/locations/[city] (Bhilai, Durg, Raipur, Jamshedpur, Jamalpur)"]
```

### Top Navigation Bar (Clean & Conversion-Focused)
`Logo (RSDC Buildcon)` | `Services ▾` | `Packages` | `Projects` | `House Plans` | `Cost Calculator` | `About` | `Contact` | **`[ Get Free Quote ]`** *(Accent Button)*

### Complete Page Inventory to Build

| # | Route | Purpose & Key Sections | Primary CTA |
| :-: | :--- | :--- | :--- |
| 1 | `/` | **Homepage:** Dual-funnel hero, trust strip, audience switcher, interactive package cards, featured portfolio + 3D-vs-actual slider, mini cost calculator, house plan quick-finder, process, founder bio, videos/reviews, quote form. | Calculate Cost / Get Free Quote |
| 2 | `/services/architecture` | **Architectural Design:** Residential, Commercial & Farm House tabs; 6 deliverables (2D Vastu, 3D Elevation, Working, Structural, Electrical, Plumbing); downloadable sample drawing set; global remote workflow. | Request Custom Plan |
| 3 | `/services/construction` | **Turnkey Construction:** Package summary, interactive 6-phase construction process (replacing 40+ text cards), quality checklist, material brand partners, warranty details, local service areas. | Estimate My Construction Cost |
| 4 | `/services/interior` | **Interior Design:** Dedicated interior copy (fixing duplicated architecture text), room-by-room gallery (Living, Kitchen, Bedroom, False Ceiling), 3-step turnkey interior process for Bhilai & Raipur. | Book Interior Consultation |
| 5 | `/services/project-management` | **PMC Services:** Approvals (Nagar Nigam/T&CP), Material Procurement, Contractor Supervision, fee structure/engagement models, benefits. | Schedule PMC Call |
| 6 | `/packages` | **Packages & Pricing:** Full side-by-side interactive comparison table for `₹900` Civil, `₹1,400` Standard, `₹1,700` Premium + `₹2/sqft` Architectural Design packages + downloadable PDF brochure. | Download Spec PDF / Estimate Cost |
| 7 | `/cost-calculator` | **Interactive Cost Calculator:** Native multi-step estimator (city, plot size, floors, built-up area, package tier, compound wall, septic/water tank, elevation add-ons) with itemized breakdown & WhatsApp/PDF export. | Get Detailed BOQ on WhatsApp |
| 8 | `/house-plans` | **Filterable House-Plan Catalog:** Filter by Plot Width/Depth, Facing (`East`, `West`, `North`, `South`), Floors, BHK, Parking, Vastu. Clean card grid + detail modal/page (`/house-plans/[slug]`). | Customize for My Plot |
| 9 | `/projects` | **Unified Portfolio:** Filter tabs (`All`, `Completed Turnkey`, `Ongoing Sites`, `3D Residential`, `Commercial`, `Farm House`, `Interiors`) + city filter. | View Case Study |
| 10 | `/projects/[slug]` | **Project Case Study:** Spec summary bar, interactive **3D Render vs. Actual Constructed** drag slider, gallery, design highlights, embedded video tour, client testimonial, related projects. | Build a Similar Home |
| 11 | `/locations/[city]` | **Local SEO City Pages:** Dedicated pages for `bhilai`, `durg`, `raipur`, `jamshedpur`, `jamalpur` with verified Google Maps embeds, local phone numbers, completed local projects, and `LocalBusiness` schema. | Book Local Site Visit |
| 12 | `/blogs` & `/blogs/[slug]` | **Resource Hub / Blog:** Working, SEO-optimized articles on construction costs in Chhattisgarh, Vastu floor plans, approvals, and material selection. | Calculate Your Budget |
| 13 | `/about` | **About RSDC Buildcon:** Brand story since 2014, Architect Rohit Singh profile, COA/engineering credentials, team roles, material brand partners, quality commitment. | Meet Our Team / Contact |
| 14 | `/contact` | **Contact & FAQs:** Native multi-step Quote Form, HQ + accurate Partner Office cards (individual verified map links), click-to-call & WhatsApp, comprehensive FAQ accordion (`FAQPage` schema). | Submit Inquiry |
| 15 | `/privacy-policy` & `/terms` | **Legal Pages:** Privacy policy for lead capture forms, terms of service, pricing disclaimer. | — |

### Required 301 Redirect Map (Preserving Existing Links & SEO)
| Legacy Google Sites URL | New Redesigned URL |
| :--- | :--- |
| `/design` | `/services/architecture` |
| `/design/residential` | `/projects?category=residential` |
| `/design/commercial` | `/projects?category=commercial` |
| `/design/farm-house` | `/projects?category=farm-house` |
| `/interior` | `/services/interior` |
| `/construction` | `/services/construction` |
| `/construction/projects` | `/projects?category=completed-turnkey` |
| `/construction/projects/*` | `/projects/*` |
| `/construction/cost-calculator` | `/cost-calculator` |
| `/project-management` | `/services/project-management` |
| `/Houseplan` | `/house-plans` |
| `/Houseplan/E` | `/house-plans?facing=east` |

---

## 5. Homepage Wireframe (Section-by-Section Build Spec)

1. **Sticky Header:** Brand logo, 6 clean nav links, phone icon, solid brass `Get Free Quote` button. Mobile drawer menu with direct Call & WhatsApp buttons.
2. **Hero Section (Full-Bleed Architectural Render with Dark Gradient Overlay):**
   - Eyebrow badge: `Since 2014 · Bhilai · Durg · Raipur & Online Pan-India`
   - `H1`: *"Architectural Design & Turnkey Home Construction Built on Transparency"*
   - Subtitle: *"From ₹2/sqft Vastu house plans nationwide to end-to-end turnkey homes starting at ₹1,400/sqft in Chhattisgarh."*
   - Dual CTAs: **`Calculate Construction Cost`** (Primary) + **`Explore House Plans`** (Secondary).
   - Trust Metrics Bar anchored at bottom of hero: `12+ Years Experience` · `200+ Designs Delivered` · `15+ Turnkey Homes` · `Verified Google Reviews`.
3. **Choose Your Requirement (2-Card Audience Router):**
   - **Building in Bhilai, Durg or Raipur?** → Turnkey Construction, Interiors & PMC (`View Packages →`).
   - **Need House Plans Anywhere in India?** → 2D Vastu Plans, 3D Elevations & Working Drawings (`Browse Plans →`).
4. **Interactive Construction Packages (Replaces Google Drive Flyers):**
   - 3 clean comparison cards: **Civil Work (`₹900/sqft`)**, **Standard Turnkey (`₹1,400/sqft` — Most Popular)**, **Premium Turnkey (`₹1,700/sqft`)**.
   - Expandable accordion per card showing material specs + link to full `/packages` comparison matrix and PDF download.
5. **Featured Projects & 3D-vs-Reality Showcase:**
   - Filter pills (`Completed Turnkey`, `3D Architecture`, `Interiors`, `Ongoing Sites`).
   - Highlighted **Interactive 3D Render vs. Actual Photo Slider** (e.g., Naveeta Dewangan / Risali / Borsi turnkey builds).
   - Clean 6-card grid linking to full project case studies.
6. **Quick Construction Cost Estimator Band (Dark Charcoal Section):**
   - Compact 3-input interactive widget (`Built-up Area sq.ft.` + `Floors` + `Package Tier`) displaying an instant estimated budget range with a `"Get Full Itemized Breakdown →"` button to `/cost-calculator`.
7. **House Plans Quick-Finder:**
   - One-click filter chips (`20×40`, `25×50`, `30×40`, `30×50`, `East Facing`, `West Facing`, `Duplex`) showing 4–6 preview cards + `"View All 50+ House Plans"` button.
8. **How We Work (4-Step Visual Process) + Material Partners Strip:**
   - Clean numbered steps (`01. Consultation & Plot Study` → `02. 2D/3D Design & Approvals` → `03. Transparent Milestone Execution` → `04. Quality Inspection & Handover`).
   - Monochrome logo strip of trusted construction material brands used.
9. **About the Founder & Why Choose RSDC:**
   - Upgraded studio portrait of **Architect Rohit Singh**, credentials, team overview, and 6 clean icon cards (replacing clipart/USD icons with verified differentiators).
10. **Video Walkthroughs & Verified Client Testimonials:**
    - Curated YouTube house-tour carousel (lazy-loaded thumbnails) + verified Google review cards with project tags and `"Write a Google Review"` link.
11. **Inline Consultation / Free Quote Section + 4-Column Footer:**
    - Quick lead form (`Name`, `Phone/WhatsApp`, `Service`, `City`, `Plot Size`) + structured footer (Brand & Credentials, Services, Locations with verified map links, Contact & Legal + `© 2026 RSDC Buildcon`).
12. **Mobile Sticky Bottom Bar:** `Call Now` (`tel:+919098119556`) | `WhatsApp` (contextual pre-filled text) | `Get Quote`.

---

## 6. Core Interactive Components to Build

### 1. `PackageComparisonMatrix`
- Side-by-side table comparing **Civil (₹900)**, **Standard (₹1,400)**, and **Premium (₹1,700)** across 8 accordion categories: *Design & Approvals, Structure (Cement/Steel/Bricks), Kitchen, Bathrooms & Sanitaryware, Doors & Windows, Flooring & Painting, Electrical & Plumbing, Warranty & Exclusions*.
- Mobile view switches cleanly to tabbed package selector so tables never break on small screens.

### 2. `ConstructionCostCalculator`
- **Inputs:** City (`Bhilai / Durg / Raipur / Other`), Plot Area or Built-up Area (`sq.ft.`), Number of Floors (`G`, `G+1`, `G+2`, `G+3`), Package Tier (`Civil ₹900` / `Standard ₹1,400` / `Premium ₹1,700`), Optional Add-ons (Compound Wall length in rft, Overhead/Underground Water Tank capacity, Septic Tank, Interior allowance).
- **Outputs:** Real-time total estimate, cost-per-sqft breakdown, phase-wise payment schedule estimate (e.g., Foundation 15%, Plinth 15%, Slab 25%, Brickwork/Plaster 20%, Finishing 25%), plus **"Send Estimate to My WhatsApp"** & **"Download PDF Summary"** lead capture.

### 3. `HousePlanFilterCatalog`
- Instant client-side filtering & search by:
  - **Facing:** East, West, North, South
  - **Plot Size / Area:** `< 1,000 sqft`, `1,000–1,500 sqft`, `1,500–2,500 sqft`, `2,500+ sqft`
  - **Floors / BHK:** 2 BHK, 3 BHK, 4+ BHK, Duplex
- Each plan card displays plan code (e.g., `E-14`), dimensions, facing badge, built-up area, Vastu badge, lightbox preview, and `"Customize This Plan (₹2/sqft)"` CTA that pre-fills the quote modal with the plan code.

### 4. `BeforeAfterRenderSlider`
- Touch-friendly drag slider comparing the **Proposed 3D Architectural Render** against the **Actual Constructed Home**—directly proving execution fidelity.

### 5. `MultiStepQuoteModal`
- 3 quick steps (<30 seconds):
  1. **What do you need?** (`Turnkey Construction` / `House Plan & 3D Design` / `Interior Design` / `PMC`)
  2. **Project Details:** City, Plot Size (`Width × Depth` or `sq.ft.`), Expected Start Timeline
  3. **Contact Info:** Name, Phone/WhatsApp, optional Email → submits to backend/CRM and offers instant WhatsApp continuation.

### 6. `OngoingSiteProgressCards`
- Displays active construction sites with location, built-up area, clean thumbnail, and a 5-step progress indicator (`Excavation` → `Plinth` → `Structure/Slab` → `MEP & Plaster` → `Finishing`).

---

## 7. Pre-Build Data & Asset Checklist (Inputs Needed from RSDC Team)

Before finalizing production content, confirm and collect the following from RSDC Buildcon:
- [ ] **Confirm Pricing:** Resolve `₹1,500` vs `₹2,000` minimum fee on House Plans; confirm current `₹900 / ₹1,400 / ₹1,700` per sq.ft. construction rates and exact material brands included per tier.
- [ ] **Confirm Official Phone & Partner Maps:** Confirm primary phone (`+91 9098119556` vs `08234030892`), official email (upgrade from `rsdcbuildcon@zohomail.in` to `hello@rsdcbuildcon.com` / `info@rsdcbuildcon.com` if desired), and exact verified Google Maps URLs + addresses for Bhilai, Raipur, Jamshedpur, and Jamalpur.
- [ ] **Credentials & Bio:** Architect Rohit Singh's official qualifications/COA registration number, start year (`2014`), and updated studio/site portrait.
- [ ] **Project Media & Specs:** Clean unwatermarked or consistently watermarked high-res 3D renders + completed photos for the top 8–10 turnkey projects (especially matching 3D-vs-actual pairs), plus plot dimensions & timelines.
- [ ] **Sample Deliverables:** 1 redacted Sample Drawing Set PDF (2D/3D/Structural/MEP) and 1 Sample Turnkey Specification/BOQ PDF.
- [ ] **House Plan Metadata:** CSV/JSON mapping of existing plans (`E1`–`E45`, plus West/North/South plans) with dimensions, facing, floors, and BHK count.

---

## 8. Phased Implementation Roadmap

### Phase 0 — Immediate Triage on Current Google Sites (Days 1–2)
*Quick fixes while the new site is being built so you stop losing leads today:*
1. Unpublish/hide the blank `/blogs` page from the top menu.
2. Remove the `"Add Headings..."` placeholder text on `/design/commercial`.
3. Fix the `₹1,500` vs `₹2,000` contradiction on `/Houseplan`, duplicate Interior copy on the homepage, mismatched `tel:` link on the cost calculator, broken partner map links on `/contact`, and major spelling typos.

### Phase 1 — Design System, Core Architecture & Primary Pages (Week 1)
1. Scaffold **Next.js + TypeScript + Tailwind CSS** project with custom design tokens and typography.
2. Build responsive Header, Mobile Sticky Action Bar, Footer, and `MultiStepQuoteModal`.
3. Build Homepage, `/about`, `/contact`, and the 4 core `/services/*` pages (Architecture, Construction, Interior, PMC).

### Phase 2 — Interactive Conversion & Catalog Features (Week 2)
1. Build `/packages` with `PackageComparisonMatrix` and downloadable PDF brochure.
2. Build `/cost-calculator` with full itemized breakdown and WhatsApp/PDF export.
3. Build `/house-plans` filterable catalog + detail pages.
4. Build `/projects` unified portfolio + `/projects/[slug]` case study template with `BeforeAfterRenderSlider` and `OngoingSiteProgressCards`.

### Phase 3 — CMS, Local SEO, Blog & Launch (Week 3)
1. Connect CMS (Sanity) for easy ongoing updates to projects, house plans, packages, and blogs.
2. Launch `/locations/[city]` pages (Bhilai, Durg, Raipur, Jamshedpur, Jamalpur) and `/blogs` with 5 initial high-intent articles.
3. Implement full Technical SEO: unique `<title>`, `<meta name="description">`, canonicals, dynamic OG tags, image `alt` tags, XML sitemap, `robots.txt`, and JSON-LD (`LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`).
4. Configure 301 redirects from all legacy Google Sites URLs, connect GA4 + Search Console + Meta Pixel, run Lighthouse audit (target 90+ Performance/SEO/Accessibility), and switch DNS for `www.rsdcbuildcon.com`.

### Phase 4 — Post-Launch Growth (Week 4+)
1. Add live Google Reviews sync and video testimonial reels.
2. Launch **Client Project Progress Portal** (private weekly milestone & photo updates for active turnkey homeowners).
3. Run targeted local search / Meta lead ads pointing directly to `/cost-calculator` and `/packages`.
