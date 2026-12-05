# RSDC Buildcon (`rsdcbuildcon.com`) — Audit & What Is Missing

> [!IMPORTANT]
> **Executive Verdict:** RSDC Buildcon has genuine real-world credibility (10+ years of experience, 200+ design projects, 15+ turnkey builds, strong 3D architectural renders, and active YouTube house tours), but its current **Google Sites** website severely undercuts that trust. High-ticket construction clients (₹15L–₹1Cr+) and pan-India house-plan buyers encounter dead pages, pricing contradictions, broken map links, zero homepage lead capture, and major SEO/mobile flaws.

---

## 1. Current Website Audit Scorecard

| Audit Dimension | Score | Key Finding |
| :--- | :---: | :--- |
| **Platform & Tech Foundation** | **3.0 / 10** | Hosted on Google Sites (`Report abuse` badge, `google.com/url` redirects, raw Google Drive links, slow iframe embeds). |
| **Visual Design & Branding** | **4.0 / 10** | Quality 3D renders clash with bright promo flyers, unedited site photos, mismatched stock clipart (including a USD `$` icon), and a casual founder portrait. |
| **UX, Navigation & Mobile** | **4.5 / 10** | Broken mobile hero wrapping, inconsistent nav/breadcrumbs, no homepage forms, and incomplete/blank subpages. |
| **Content & Trust Signals** | **4.0 / 10** | Contradictory pricing & timelines, copy-paste errors, pervasive spelling mistakes, broken partner maps, and missing architect credentials. |
| **SEO & Accessibility** | **2.5 / 10** | Missing meta description & canonical tag, broken OG description, empty `<title>` tags, 84% of homepage images missing `alt` text, and unindexable pricing images. |
| **Conversion Funnel** | **3.5 / 10** | No primary hero CTA, zero native forms on service pages, no interactive package matrix, and an off-brand iframe cost calculator with a wrong phone link. |

---

## 2. Critical Bugs, Broken Pages & Content Errors Found

### A. Dead, Blank & Unfinished Pages
1. **`/blogs` is completely blank:** Loads with an empty `<title>`, zero headings, and an empty white embed frame.
2. **`/design/commercial` shows live editor placeholder text:** Displays `"Add Headings and they will appear in your table of contents."` and contains only 2 projects.
3. **`/design/farm-house` has zero copy:** No description, specifications, or value proposition—only 13 unlabelled gallery images and a `Chat now` button.

### B. Broken Links & Misrouted Contact Details
1. **Duplicate/wrong partner links on `/contact`:** All 4 `Address` links (Bhilai, Raipur, Jamshedpur, Jamalpur) point to Bhilai (`g.page/RSDC_bhilai`), and the Raipur, Jamshedpur, and Jamalpur `Google Map` links all point to the identical map URL.
2. **Mismatched phone link on `/construction/cost-calculator`:** Visible text says `Call us Now: 9098119556`, but the actual `tel:` link dials `08234030892`.
3. **Construction packages open raw Google Drive files:** Clicking the homepage `@1400/sqft` and `@1700/sqft` flyers opens Google Drive preview tabs; the center `₹900/sqft` Civil Work flyer is unlinked and vertically misaligned.
4. **Outbound Google redirect wrappers:** Social and external links pass through `google.com/url?q=...`, which looks unprofessional and degrades link trust.

### C. Contradictions, Copy-Paste Bugs & Typos
1. **Pricing contradiction on `/Houseplan`:** Hero states `Minimum Fees *₹1500`, while the paragraph directly below states `(*Minimum fees is ₹2000)`.
2. **Experience timeline contradiction:** Flyers say `Since 2014`, homepage says `12+ Years of Experience`, and `/interior` says `over 11 years of experience`.
3. **Duplicated service description:** On the homepage (`Our Service`), the **Interior** card copies the **Architecture** card text word-for-word, and the 4th card (`PMC`) sits orphaned on row 2.
4. **Wrong client name in breadcrumb:** `/construction/projects/naveeta-dewangan` displays `Home > Construction > Projects > Pawan Deshmukh` and `Completition Year: 2026`.
5. **Broken package copy on `/construction`:** States `"with tthree distinct packages: Quality, and Premium"` (lists two names in bold, three in bullets).
6. **Outdated/malformed footer:** Shows `@2025 RSDC: All rights reserved` (`@` instead of `©`, outdated year) with no address, phone/email text, service links, or legal pages.
7. **Pervasive spelling & formatting typos:**
   - `Residentail` (breadcrumb on `/design/residential`)
   - `Comercial` (breadcrumb on `/design/commercial`)
   - `Team of Professsional` (homepage & `/construction`)
   - `Use of Latest Techology`, `Reasons to chose`, `Murrum fillling`, `Chicken mess above pipe`, `✓ S ite Cleaning` (`/construction`)
   - `Discuses your Requirement & Budget` (`/design`)
   - `boundary wall lenght`, `Ju st enter...` (`/construction/cost-calculator`)
   - Split digit spans in DOM headings: `2 00+`, `15 +`, and decorative pipe prefixes `│About Us`, `│Our Service`.

---

## 3. What Features Are Missing

RSDC Buildcon serves **two distinct customer journeys**:
- **Funnel 1 (Local High-Ticket):** Homeowners in **Bhilai, Durg, and Raipur** hiring for ₹15L–₹1Cr+ turnkey construction, civil work, interiors, and PMC.
- **Funnel 2 (Pan-India / Global Remote):** Plot owners nationwide/NRIs buying **₹2/sqft 2D Vastu floor plans, 3D elevations, and working drawings**.

The current website lacks the core features required to convert either audience effectively:

### A. Missing Conversion & Lead-Generation Features
| Missing Feature | Why It Matters | Priority |
| :--- | :--- | :---: |
| **Interactive Construction Package Comparison Table** | Pricing (`₹900` Civil, `₹1,400` Standard, `₹1,700` Premium) is currently trapped in non-searchable flyer images. Buyers need an expandable, side-by-side matrix comparing structure, cement/steel brands, flooring, doors/windows, plumbing, electrical, sanitaryware, and paint specs—plus a downloadable PDF brochure. | **P0** |
| **Native Branded Construction & Design Cost Calculator** | The current iframe calculator is slow (timed out at 10s), visually jarring (green table over blue sky), and fails to capture leads. Missing: a fast, branded calculator supporting city, plot area, number of floors, package tier, boundary wall/water tank add-ons, and instant itemized breakdown sent to WhatsApp/email. | **P0** |
| **Multi-Step "Get Free Quote / Book Consultation" Modal & Inline Forms** | There are **zero native forms** on the homepage or service pages—only a low-contrast Google Form on `/contact`. Missing: a smart quote flow capturing Service Type (Turnkey / Design / Interior / PMC), City, Plot Dimensions, Budget Range, and Timeline. | **P0** |
| **Clear Hero Value Proposition & Dual CTAs** | The hero currently has only the brand name, plain text links, and a floating phone circle that breaks on mobile. Missing: a sharp headline stating *what RSDC does + where*, plus clear primary/secondary CTA buttons (`Calculate Cost` / `Explore House Plans`). | **P0** |
| **Contextual Floating WhatsApp + Call Bar** | Missing a persistent mobile/desktop action bar that pre-fills WhatsApp messages with page context (e.g., the specific package or house plan the user was viewing). | **P1** |

### B. Missing Portfolio & Catalog Features
| Missing Feature | Why It Matters | Priority |
| :--- | :--- | :---: |
| **Searchable & Filterable House-Plan Catalog** | `/Houseplan/E` is a flat scroll of 45+ images. Missing: interactive filters for **Plot Size (Width × Depth)**, **Facing (East/West/North/South)**, **Floors (G / G+1 / G+2)**, **BHK**, **Vastu Compliance**, and **Parking**, plus a lightbox zoom and *"Customize This Plan"* CTA. | **P0** |
| **Filterable Project Portfolio (Category, City, Status)** | Projects are scattered across disconnected pages with inconsistent lists between homepage and `/construction/projects`. Missing: one unified portfolio filterable by Residential, Commercial, Interior, Farmhouse, City, and Completed vs Ongoing. | **P1** |
| **3D Proposed Render vs. Actual Constructed Photo Slider** | One of RSDC's strongest proof points (seen statically on Naveeta Dewangan's page) is delivering homes that match their 3D renders. Missing: an interactive before/after drag slider across turnkey case studies. | **P1** |
| **Standardized Turnkey Case Study Template** | Most project cards only show a neighborhood label (e.g., *Risali, Bhilai*). Missing: consistent spec sheets (Plot Size, Built-up Area, Package Tier, Timeline, Key Highlights, Walkthrough Video, Client Quote). | **P1** |
| **Structured "Ongoing Construction Sites" Progress Cards** | Raw unlabelled under-construction photos look messy. Missing: clean progress cards showing site location, built-up area, **current construction stage bar** (*Foundation → Plinth → Slab → Plaster → Finishing*), and expected handover date. | **P2** |

### C. Missing Trust, Authority & Client Experience Features
| Missing Feature | Why It Matters | Priority |
| :--- | :--- | :---: |
| **Downloadable Sample Deliverables (Drawing Set & BOQ)** | Remote design buyers and local turnkey clients hesitate without seeing deliverable quality. Missing: gated or instant previews of a redacted **Sample 2D/3D/Structural/MEP Drawing PDF** and a **Sample Turnkey BOQ / Agreement**. | **P1** |
| **Credentials, Team & Material Brand Partners** | High-ticket construction requires institutional trust. Missing: Architect COA registration/degrees, key team profiles (structural engineer, site supervisors, interior designer), material partner logos (UltraTech, Tata Tiscon, Jaquar, Asian Paints, Finolex, etc.), and workmanship/structural warranty details. | **P1** |
| **Interactive 6-Phase Process Timeline** | `/construction` dumps 40+ tiny step cards with typos. Missing: a clean, scannable 6-stage stepper with expandable checklists and quality-control milestones. | **P1** |
| **Live Verified Google Reviews Widget + Video Pairing** | Testimonials are currently plain text boxes with uneven column whitespace. Missing: live Google star rating badge, review count, verified client badges, and pairing written reviews with YouTube house tour videos. | **P1** |
| **Proper Structured Footer & Legal Compliance** | Missing a multi-column footer with HQ & partner offices, clickable phone/email, service & quick links, **Privacy Policy**, **Terms & Conditions**, and accurate copyright (`© 2026 RSDC Buildcon`). | **P0** |
| **Client Project Progress Portal (Phase 2)** | Especially valuable for out-of-station/NRI clients building in Bhilai/Raipur: a private link/login showing weekly site photos, milestone sign-offs, and stage payment schedules. | **P2** |

### D. Missing Technical, SEO & Accessibility Foundations
| Missing Item | Current Gap | Priority |
| :--- | :--- | :---: |
| **Custom Production Platform (Off Google Sites)** | Google Sites restricts custom scripts, schema markup, fast image delivery, URL hygiene, and brand polish. | **P0** |
| **On-Page SEO Metadata** | Homepage lacks `<meta name="description">`, `<link rel="canonical">`, and valid `og:description` (currently `"Design Projects\n"`). `/interior` and `/blogs` had empty `<title>` tags. | **P0** |
| **Semantic HTML & Heading Hierarchy** | Multiple `H1`s on `/Houseplan`, missing top `H1` on `/contact`, decorative `│` characters inside `H2`s. | **P0** |
| **Image Accessibility & Optimization** | **37 of 44 homepage images (84%) have no `alt` attribute**; 1 broken `0×0` image node; unoptimized sizing & inconsistent aspect ratios. | **P0** |
| **Structured Data (JSON-LD Schema)** | Missing `LocalBusiness` / `HomeAndConstructionBusiness`, `Service`, `FAQPage`, `BreadcrumbList`, and `Review` schema for Google rich results and local pack visibility. | **P1** |
| **Dedicated Local SEO Landing Pages** | No dedicated, accurately mapped landing pages targeting *"House Construction in Bhilai"*, *"Turnkey Builders in Raipur"*, *"Architect in Durg"*, plus Jamshedpur & Jamalpur partner pages. | **P1** |
| **Working Blog & Home-Building Resource Hub** | `/blogs` is blank—missing organic search traffic for high-intent queries like *"House Construction Cost in Bhilai/Raipur 2026"* and *"Vastu Floor Plans"*. | **P1** |
| **Analytics & Conversion Tracking** | Missing clean GA4, Google Search Console, Meta Pixel, and event tracking for Cost Calculator completions, Quote Form submissions, Phone clicks, and WhatsApp clicks. | **P1** |
| **Mobile-First Responsive Polish** | Hero text breaks mid-pipe, `Call now` button overlaps hero image, and raster flyer text is unreadable on `375px` screens. | **P0** |

---

## 4. Summary: Top 10 Highest-ROI Missing Items

1. **Migration off Google Sites** to a custom, fast, SEO-ready web application (Next.js + Tailwind + CMS).
2. **Interactive Package Comparison Matrix** replacing Google Drive raster flyers (`₹900` / `₹1,400` / `₹1,700/sqft`).
3. **Native Branded Cost Calculator** with instant estimate + WhatsApp/PDF lead capture.
4. **Filterable House-Plan Catalog** (by plot size, facing, floors, BHK, Vastu).
5. **Multi-Step Quote / Consultation Funnel** integrated into header, hero, and every service page.
6. **Unified Filterable Portfolio + 3D-vs-Actual Photo Sliders** for completed turnkey homes.
7. **Complete Content & Trust Overhaul** (fix all typos, pricing contradictions, broken partner maps, wrong phone link, blank `/blogs`, and placeholder text).
8. **Brand-Consistent Visual System & Photography** (remove USD/clipart icons, casual car photo, and neon flyers; add architect credentials & material partner logos).
9. **Full Technical & Local SEO Foundation** (metadata, `alt` tags, JSON-LD schema, city landing pages, 301 redirects).
10. **Downloadable Sample Drawings & Turnkey BOQ** to convert skeptical remote and local buyers faster.
