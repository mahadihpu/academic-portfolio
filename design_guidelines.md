# Design Guidelines: Academic & Research Portfolio for MD MAHADI HASAN

## Design Approach & Philosophy

**Selected Approach:** Reference-Based Hybrid  
**Primary Inspirations:** Linear (typography & restraint) + Notion (content organization) + Modern academic portfolios (credibility)

**Core Principle:** Professional credibility through refined simplicity. This portfolio must establish academic authority while showcasing technical expertise—balancing scholarly gravitas with modern web design sophistication.

---

## Typography System

**Font Hierarchy:**
- **Primary Font:** Inter or similar geometric sans-serif via Google Fonts CDN
- **Headings:** 
  - H1 (Hero Name): text-5xl to text-7xl, font-bold, tracking-tight
  - H2 (Section Titles): text-4xl to text-5xl, font-bold
  - H3 (Subsections): text-2xl to text-3xl, font-semibold
  - H4 (Card Titles): text-xl, font-semibold
- **Body Text:** text-base to text-lg, font-normal, leading-relaxed for optimal readability
- **Metadata/Labels:** text-sm, font-medium, tracking-wide, uppercase for status badges and dates

**Research-Specific Typography:**
- Paper titles: text-xl, font-semibold, line-clamp-2 for cards
- Abstracts: text-sm, leading-relaxed, max 3-4 lines with "Read more" expansion
- Author roles: text-sm, italic emphasis

---

## Layout & Spacing System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistency
- Component padding: p-6 to p-8 for cards
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Container max-width: max-w-7xl with px-4 to px-8 horizontal padding
- Grid gaps: gap-6 to gap-8 for card grids

**Section-Specific Layouts:**

**Hero Section:**
- Full viewport height (min-h-screen) with centered content
- Gradient background treatment (subtle, professional)
- Z-layered composition: Background → Content → Floating elements
- Large hero image placeholder on right side (desktop) or background (mobile)
- CTA button group with glass-morphism effect: backdrop-blur-sm with semi-transparent background
- Social icons: flex horizontal row, gap-4, text-2xl

**Research & Publications:**
- Card grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card features:
  - Top: Publication venue image/logo (16:9 aspect ratio, rounded-t-lg)
  - Status badge: absolute top-4 right-4 positioning
  - Content area: p-6 with structured hierarchy
  - Paper title → Venue → Role → Abstract preview → Keywords chips
- Status badges: px-3 py-1, rounded-full, text-xs font-semibold

**Projects Section:**
- Card grid: grid-cols-1 lg:grid-cols-2 for larger project showcases
- Each card:
  - Project screenshot/mockup image: aspect-video, rounded-t-xl
  - Content padding: p-8
  - Tech stack: flex-wrap gap-2 with pill-shaped badges
  - Live link buttons: flex gap-3 with primary + secondary CTAs
  - Hover state: translate-y effect (subtle -2px lift)

**Experience Timeline:**
- Vertical timeline with left-aligned connector line (border-l-2)
- Timeline nodes: absolute positioned icons with rounded background
- Content cards: ml-12, p-6, hover:shadow-lg transition
- Date labels: text-sm, font-medium, mb-2
- Bullet points: list-disc, pl-4, space-y-1, text-sm

**Awards & Certifications:**
- Masonry grid layout (use CSS columns or library like react-masonry-css)
- Card sizes: Variable heights based on content
- Certificate images: w-full, rounded-lg, mb-4, cursor-pointer
- Modal overlay: Full-screen with certificate zoom, backdrop blur

---

## Component Library

**Cards (Reusable Pattern):**
- Base: rounded-xl, shadow-md, hover:shadow-xl, transition-all
- Border: border subtle accent
- Overflow: overflow-hidden for image flush edges

**Buttons:**
- Primary CTA: px-8 py-3, rounded-lg, font-semibold, text-base
- Secondary: px-6 py-2.5, rounded-lg, border-2
- Icon buttons: p-3, rounded-full
- Glass buttons (hero): backdrop-blur-md, bg-opacity-20, border

**Badges & Chips:**
- Skills: px-4 py-2, rounded-full, text-sm, inline-flex, gap-2
- Status: px-3 py-1, rounded-full, text-xs, font-bold, uppercase
- Keywords: px-3 py-1.5, rounded-md, text-xs

**Form Elements:**
- Input fields: px-4 py-3, rounded-lg, border-2, focus:ring-2
- Textarea: min-h-[150px]
- Labels: text-sm, font-medium, mb-2, block
- Form container: max-w-2xl with proper spacing

**Navigation:**
- Desktop: Sticky top header, backdrop-blur-lg, border-b
- Logo/Name: text-xl, font-bold
- Nav links: flex gap-8, hover:underline underline-offset-4
- Mobile: Hamburger → Full-screen overlay menu with large text links

---

## Images Specification

**Hero Section:**
- Large professional portrait or abstract tech-themed background (1920x1080)
- Placement: Right half of viewport (desktop), background overlay (mobile)
- Treatment: Subtle gradient overlay for text contrast

**Research Cards (3 images):**
- Journal/conference logos or thematic illustrations
- Size: 400x225 per card (16:9 aspect ratio)
- Suggested themes: 
  1. AI/Neural network visualization for "Impact of AI" paper
  2. Customer analytics dashboard for "Customer Attrition" paper
  3. Agricultural commodities/market graphs for "Agricultural Markets" paper

**Project Cards (3 images):**
- Live screenshots or mockups of actual projects
- Size: 800x450 per card (16:9 aspect ratio)
- Sources: Screenshot the live sites provided:
  1. Weiya Trading e-commerce homepage
  2. Hanshan CRM dashboard interface
  3. Lead Spark Google scraper tool interface

**Awards & Certifications:**
- 6 certificate images (variable sizes, maintain aspect ratio)
- Actual certificate scans or high-quality photos
- Clickable to expand in modal view

**About Me:**
- Professional headshot: 400x400, rounded-full or rounded-2xl
- Placement: Left or right side with text wrapping

---

## Content Density & Pacing

**Section Rhythm:**
- Hero: Maximum impact, minimal elements
- About: 60% text, 40% visual (photo + skills)
- Experience: Dense information, scannable with timeline visual anchor
- Research: Balanced cards with images, equal visual weight
- Projects: Image-heavy with concise descriptions
- Awards: Visual masonry, lighter text
- Skills: Compact chip grid, high information density
- Contact: Generous whitespace around form, emphasis on usability

**Scroll Experience:**
- Sections use natural height, no forced viewport constraints
- Fade-in animations on scroll (Framer Motion): opacity 0→1, translateY 20→0
- Stagger children animations in card grids (delay increments of 0.1s)

---

## Accessibility & Interaction

**Focus States:**
- All interactive elements: ring-2 ring-offset-2 on focus
- Skip-to-content link for keyboard navigation

**Responsive Breakpoints:**
- Mobile: < 768px (single column, stacked)
- Tablet: 768-1024px (2-column grids)
- Desktop: > 1024px (3-column grids, full layout)

**Interactive Elements:**
- Certificate modals: Click to expand, ESC to close, backdrop click to dismiss
- "Read more" toggles for research abstracts
- Smooth scroll anchors for navigation links
- Form validation: inline error messages below fields

---

## Dark Mode Strategy

Implement using next-themes with toggle in header:
- Maintain ALL layout and spacing exactly as light mode
- Icons for theme toggle: Sun/Moon via Heroicons
- Toggle button: top-right header, p-2 rounded-full

**Critical:** No color specifications here—handled separately. Focus remains on structural consistency across themes.