# Fork Circle — Premium Technology Community Website

> **Tagline**: BUILD. CONNECT. COLLABORATE.  
> **Positioning**: An independent technology community connecting developers, students, hackathon organizers, startups, colleges, and industry sponsors.

---

## ✦ Overview

Fork Circle is a modern, responsive, editorial-inspired website engineered for an emerging technology and builder collective. 

It is crafted with a **premium minimalist editorial aesthetic**:
- **Palette**: Deep graphite/obsidian canvas (`#07080B`), elevated surfaces (`#0D0F16`), crisp white/off-white typography, and electric cyan / neon teal highlights (`#00F2FE`, `#00F5D4`).
- **Typography & Layout**: Bold oversized display typography, technical monospace badges, asymmetric grid alignments, and technical tick accents (`editorial-box`).
- **Authentic Positioning**: Positions Fork Circle strictly as a technology builder community and sponsorship facilitator — avoiding generic coding bootcamps, job portals, or spammy course platforms.

---

## ✦ Pages & Routes Implemented

All 6 required pages plus the API endpoint are fully built and statically optimized:

1. **Home (`/`)**:
   - Small headline: `"AN INDEPENDENT TECHNOLOGY COMMUNITY"`
   - Main headline: `"WHERE BUILDERS CONNECT AND IDEAS MOVE FORWARD."`
   - Description & dual CTAs: `"Explore Collaborations"` and `"Join the Community"`.
   - Interactive editorial network topology HUD (`HeroVisual.tsx`).
   - Sections: **Introduction**, **What We Do** (5 offerings), **Why Fork Circle** (4 core value pillars), **Collaboration Scope**, **Community Preview** (with live community terminal), and **Final CTA** (`"LET'S BUILD SOMETHING TOGETHER."`).

2. **About (`/about`)**:
   - **Our Story**: The genesis of Fork Circle and why solving the sponsorship/mentorship isolation in student tech matters.
   - **Our Mission**: To make technology opportunities, resources, and industry connections accessible to emerging builders.
   - **Our Vision**: To create a collaborative ecosystem where talent, ideas, resources, and opportunities meet.
   - **Our Values**: Collaboration, Innovation, Accessibility, Community, and Execution.
   - Clear distinction of what Fork Circle is *not*.

3. **Collaborate With Us (`/collaborate`)**:
   - Opening headline: `"HAVE AN IDEA? LET'S MAKE IT HAPPEN."`
   - Detailed breakdown of eligible partner categories (Hackathon Organizers, Colleges & Universities, Tech Companies, Startup Founders, Student Communities, Developer Platforms, Potential Sponsors).
   - **Full Interactive Form**: Client-side validation + server-side validation, loading states, error states, and a real confirmation card with a generated Reference ID (`FLX-...`) and copy button.

4. **Collaboration Details (`/collaboration-details`)**:
   - In-depth specifications of all 6 collaboration tracks:
     1. `01. Hackathon Support`
     2. `02. Monetary Sponsorship`
     3. `03. In-kind Sponsorship`
     4. `04. Speakers & Mentors`
     5. `05. Promotional Partnerships`
     6. `06. College & Community Partnerships`
   - Deliverables checklist for each track.
   - **"HOW COLLABORATION WORKS"**: 5-step operational protocol.

5. **Communities (`/communities`)**:
   - Prominent **WhatsApp Builder Community CTA** with direct join link.
   - **Developer Network**: Specialization guilds (Full-Stack, AI, Open Source).
   - **Hackathon Ecosystem**: Discover hackathons and match with teammates.
   - **Partner Communities**: Labeled configurable pilot nodes (no false metrics).
   - **Community Opportunities**: Curated bulletin of upcoming hackathons and lead programs.

6. **Connect (`/connect`)**:
   - **Team**: Realistic placeholder profiles with names, roles, photographs, and LinkedIn links.
   - **College & Institutional Associations**: Configurable affiliations matrix with category tags and non-endorsement clarity.
   - **Social Channels**: WhatsApp, LinkedIn, Instagram, X/Twitter, GitHub.
   - **Contact Channels**: Direct official email channels for partnerships, DevRel, and general inquiries.

7. **Backend API (`/api/collaborate`)**:
   - Next.js App Router route handler (`POST`).
   - Server-side field validation (character length, regex email check, valid collaboration type enum).
   - Returns HTTP 400 with structured field errors on invalid submissions.
   - Returns HTTP 200 with unique reference ID (`FLX-TIMESTAMP-RANDOM`) and submission confirmation on success.

---

## ✦ Centralized Configuration

All brand data, social links, team members, institutional affiliations, and offerings are centralized in:

📂 [`src/config/site.ts`](file:///C:/Users/mansi/OneDrive/Desktop/business%20management/Forked/Forked%20Website/src/config/site.ts)

You can easily modify:
- `siteConfig.socials.whatsapp` — your official WhatsApp community invite URL
- `siteConfig.socials.linkedin` / `instagram` / `twitter` / `github`
- `siteConfig.contact.officialEmail` / `partnershipsEmail` / `sponsorshipEmail`
- `siteConfig.teamMembers` — replace placeholders with confirmed founders and team members
- `siteConfig.institutionalPartners` — update college societies and partner institutions
- `siteConfig.partnerCommunities` — update affiliated clubs and societies

---

## ✦ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom editorial configuration
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Fonts**: Inter & JetBrains Mono (`next/font/google`)

---

## ✦ Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm run start
```
