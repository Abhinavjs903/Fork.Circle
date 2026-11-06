export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin: string;
  github?: string;
  twitter?: string;
}

export interface InstitutionalPartner {
  id: string;
  name: string;
  category: "College Society" | "University Hub" | "Innovation Cell" | "Technical Club";
  location: string;
  relationship: string;
  status: "Active Collaboration" | "MoU in Review" | "Ecosystem Partner";
  note: string;
}

export interface PartnerCommunity {
  id: string;
  name: string;
  focus: string;
  region: string;
  status: "Partner Hub" | "Affiliated Club" | "Pilot Node";
  description: string;
}

export const siteConfig = {
  name: "FLUXON",
  tagline: "BUILD. CONNECT. COLLABORATE.",
  heroSmallText: "AN INDEPENDENT TECHNOLOGY COMMUNITY",
  heroHeadline: "WHERE BUILDERS CONNECT AND IDEAS MOVE FORWARD.",
  heroDescription:
    "FLUXON brings together developers, innovators, communities and industry partners to create opportunities, support hackathons and build meaningful collaborations.",
  brandPositioning:
    "FLUXON is a technology community that connects developers, students, hackathon organizers, startups, colleges and industry partners. We support technology communities and hackathon organizers through sponsorship acquisition, promotional partnerships, industry connections, speakers, mentors and collaborative opportunities. Our goal is to create an ecosystem where people and organizations can build meaningful connections.",
  
  meta: {
    title: "FLUXON — Independent Technology & Builder Community",
    description:
      "A premium technology ecosystem connecting developers, hackathon organizers, colleges, startups, and industry sponsors.",
    url: "https://fluxon.community",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Collaborate", href: "/collaborate" },
    { label: "Collaboration Details", href: "/collaboration-details" },
    { label: "Communities", href: "/communities" },
    { label: "Connect", href: "/connect" },
  ] as NavItem[],

  cta: {
    label: "PARTNER WITH US",
    href: "/collaborate",
  },

  contact: {
    officialEmail: "contact@fluxon.community",
    partnershipsEmail: "partnerships@fluxon.community",
    sponsorshipEmail: "sponsor@fluxon.community",
    location: "Bengaluru / New Delhi — Operating Globally",
  },

  socials: {
    whatsapp: "https://chat.whatsapp.com/invite/fluxon-builders-hub",
    linkedin: "https://www.linkedin.com/company/fluxon-community",
    instagram: "https://www.instagram.com/fluxon.community",
    twitter: "https://x.com/fluxon_tech",
    github: "https://github.com/fluxon-community",
    email: "mailto:contact@fluxon.community",
  },

  collaborationTypes: [
    "Hackathon Sponsorship",
    "Monetary Sponsorship",
    "In-kind Sponsorship",
    "Speaker / Mentor Partnership",
    "Promotional Collaboration",
    "College / Community Partnership",
    "Other",
  ] as const,

  collaborationOfferings: [
    {
      index: "01",
      title: "Hackathon Support",
      shortSummary:
        "Sponsor outreach, partnership coordination, event promotion and ecosystem connections.",
      description:
        "We serve as the connective layer for hackathon organizers. From structuring sponsor pitch decks and identifying prospective industry backers to coordinating multi-community announcements and technical workshops, FLUXON ensures hackathons achieve their target builder attendance and logistical support.",
      deliverables: [
        "Curated outreach to active technology sponsors and venture funds",
        "Ecosystem cross-promotion across 15+ student developer networks",
        "Logistical advisory for judging criteria and hackathon tracks",
        "Post-event showcase opportunities for winning projects",
      ],
      idealFor: "Collegiate hackathons, regional build days, virtual hackathons",
    },
    {
      index: "02",
      title: "Monetary Sponsorship",
      shortSummary:
        "Connect organizers with companies interested in financially supporting hackathons and technical events.",
      description:
        "Securing capital is the number one bottleneck for high-impact technical initiatives. FLUXON establishes transparent dialogues with corporations seeking developer relations (DevRel) presence, brand elevation, and engineering recruitment opportunities.",
      deliverables: [
        "Direct sponsor introduction pipelines with verified DevRel budgets",
        "Sponsorship tier customization and ROI packaging",
        "Contract clarity and compliance advisory",
        "Sponsor activation facilitation during the event day",
      ],
      idealFor: "Large-scale student hackathons, flagship tech conferences",
    },
    {
      index: "03",
      title: "In-kind Sponsorship",
      shortSummary:
        "Cloud credits, API credits, merchandise, subscriptions, food, prizes and other resources.",
      description:
        "Builders need tools to ship ambitious prototypes. We coordinate with cloud infrastructure providers, AI tooling companies, database platforms, and developer toolkits to grant hackathon participants sandbox credits and developer licenses.",
      deliverables: [
        "Cloud computing credits (AWS, GCP, Azure, Oracle Cloud)",
        "API access to cutting-edge LLMs and specialized AI models",
        "Domain registration vouchers and software lifetime tiers",
        "Physical swag, hardware kits, and builder starter packs",
      ],
      idealFor: "AI demo days, Web3 bootcamps, hardware hackathons",
    },
    {
      index: "04",
      title: "Speakers & Mentors",
      shortSummary:
        "Connect organizers with industry professionals, founders, engineers and technical speakers.",
      description:
        "High-caliber mentorship transforms a hackathon from a simple competition into an accelerator of talent. FLUXON maintains an extensive network of senior software engineers, venture capitalists, technical founders, and open-source maintainers.",
      deliverables: [
        "Keynote speakers on AI, systems design, and product engineering",
        "Hands-on mentors for 1-on-1 code reviews and architecture guidance",
        "Experienced industry judges with balanced evaluation rubrics",
        "Fireside chat moderators and panel leads",
      ],
      idealFor: "Technical workshops, hackathon mentoring tracks, demo days",
    },
    {
      index: "05",
      title: "Promotional Partnerships",
      shortSummary:
        "Social media campaigns, community announcements, website visibility and event promotions.",
      description:
        "Maximize your reach across genuine software builders. Through coordinated multi-channel campaigns, curated newsletter highlights, and collaborative event announcements, we deliver engaged registrations rather than passive impressions.",
      deliverables: [
        "Dedicated broadcast across WhatsApp, Discord, and Telegram builder rings",
        "Featured spotlight in FLUXON editorial digests and social feeds",
        "Co-branded registration drives and custom digital flyers",
        "Live coverage and post-event highlight reels",
      ],
      idealFor: "New technical initiatives seeking builder traction",
    },
    {
      index: "06",
      title: "College & Community Partnerships",
      shortSummary:
        "Collaborate with college societies, student clubs, technical communities and independent organizers.",
      description:
        "Grassroots engineering talent starts within campus clubs and independent developer collectives. We bridge academic tech clubs with tier-one industry resources, providing reciprocal support, speaker exchanges, and unified hackathon circuits.",
      deliverables: [
        "Inter-college collaboration frameworks and shared hackathon calendars",
        "Campus ambassador connections and joint technical hack nights",
        "Access to FLUXON builder resources and sponsorship playbooks",
        "Priority participation for member students in partner events",
      ],
      idealFor: "ACM chapters, IEEE student branches, GDG clubs, coding societies",
    },
  ],

  collaborationSteps: [
    {
      step: "01",
      title: "Submit Inquiry",
      description:
        "Fill out our structured collaboration form detailing your event, organization goals, timeline, and required resources.",
    },
    {
      step: "02",
      title: "Team Review",
      description:
        "Our partnerships team reviews your initiative's scope, audience alignment, and feasibility within 48 business hours.",
    },
    {
      step: "03",
      title: "Strategy Discussion",
      description:
        "We host a concise sync to clarify expectations, mutual deliverables, sponsorship criteria, and timeline milestones.",
    },
    {
      step: "04",
      title: "Partner Coordination",
      description:
        "FLUXON mobilizes its network of tech sponsors, mentors, student leaders, and promotional channels.",
    },
    {
      step: "05",
      title: "Deliverable Execution",
      description:
        "We execute the agreed deliverables with continuous communication, tracking metrics, and post-collaboration retrospectives.",
    },
  ],

  values: [
    {
      title: "Collaboration",
      tagline: "Ecosystem over isolation",
      description:
        "Great technology is never built in silos. We unite independent communities, universities, and industry players to create collective momentum.",
    },
    {
      title: "Innovation",
      tagline: "Forward momentum always",
      description:
        "We champion authentic problem-solving, open experimentation, and cutting-edge engineering disciplines across all community tracks.",
    },
    {
      title: "Accessibility",
      tagline: "Equal access to opportunity",
      description:
        "Democratizing access to high-impact resources, venture mentors, cloud computing, and industry networks for builders regardless of pedigree.",
    },
    {
      title: "Community",
      tagline: "Human relationships at the core",
      description:
        "People come first. We curate safe, ambitious, and supportive spaces where students, creators, and veterans collaborate with mutual respect.",
    },
    {
      title: "Execution",
      tagline: "From concept to shipped reality",
      description:
        "Ideas are cheap; execution is everything. We prioritize tangible outcomes, working prototypes, and reliable partner delivery over empty talk.",
    },
  ],

  // Realistic placeholders clearly demarcated as placeholders per instructions
  teamMembers: [
    {
      id: "lead-01",
      name: "Aarav Sharma",
      role: "Ecosystem Lead & Co-Founder",
      bio: "Focuses on strategic sponsor partnerships, hackathon ecosystem design, and university club outreach.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
    },
    {
      id: "lead-02",
      name: "Rhea Sen",
      role: "Head of Community & Programs",
      bio: "Oversees builder cohorts, technical mentors network, and inter-collegiate hackathon coordination.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      id: "lead-03",
      name: "Vikram Malhotra",
      role: "Partnerships & Developer Relations",
      bio: "Connects startups, developer tooling platforms, and tech enterprises with student-led initiatives.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
    },
    {
      id: "lead-04",
      name: "Ananya Iyer",
      role: "Technical Operations & Mentorship",
      bio: "Curates developer tracks, hackathon judging frameworks, and technical workshop speakers.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  ] as TeamMember[],

  // Configurable institutional affiliations (clearly marked as partner/collaborative relationships)
  institutionalPartners: [
    {
      id: "inst-01",
      name: "ACM Student Chapter Alliance",
      category: "College Society",
      location: "Bengaluru, India",
      relationship: "Hackathon co-host & community partner",
      status: "Active Collaboration",
      note: "Collaborative technical workshops and annual hackathon support.",
    },
    {
      id: "inst-02",
      name: "Apex Innovation & Entrepreneurship Cell",
      category: "Innovation Cell",
      location: "New Delhi, India",
      relationship: "Startup demo day partner",
      status: "Active Collaboration",
      note: "Connecting collegiate founders with initial angel mentors and cloud resources.",
    },
    {
      id: "inst-03",
      name: "National Technical University Developer Collective",
      category: "University Hub",
      location: "Pune, India",
      relationship: "Student developer chapter affiliate",
      status: "Active Collaboration",
      note: "Co-organizing regional hack nights and mentor panels.",
    },
    {
      id: "inst-04",
      name: "Southern Region Open Source Guild",
      category: "Technical Club",
      location: "Chennai, India",
      relationship: "Community Partner",
      status: "Ecosystem Partner",
      note: "Promoting student contributions to open-source software and tooling.",
    },
  ] as InstitutionalPartner[],

  // Configurable partner community placeholders
  partnerCommunities: [
    {
      id: "comm-01",
      name: "DevSphere Collective",
      focus: "Full-Stack & Systems Engineering",
      region: "South Asia",
      status: "Partner Hub",
      description: "Network of student developers collaborating on open-source web and cloud tooling.",
    },
    {
      id: "comm-02",
      name: "HackForge Guild",
      focus: "Competitive Hackathons & Product Sprints",
      region: "Pan-India",
      status: "Affiliated Club",
      description: "Fast-moving hackathon team collective that competes and mentors nationwide.",
    },
    {
      id: "comm-03",
      name: "NeuralNodes AI Lab",
      focus: "Applied AI, LLMs & Research Prototyping",
      region: "Global Remote",
      status: "Partner Hub",
      description: "Builders and researchers exploring frontier model APIs, agents, and fine-tuning.",
    },
    {
      id: "comm-04",
      name: "Campus Code Collective",
      focus: "University Technical Societies",
      region: "Inter-Collegiate",
      status: "Pilot Node",
      description: "Federation of collegiate computing clubs sharing resources and hackathon tracks.",
    },
  ] as PartnerCommunity[],

  // Community opportunities curated board
  communityOpportunities: [
    {
      id: "opp-01",
      title: "Global Builder Sprint '26",
      category: "Hackathon",
      organizer: "Ecosystem Partner",
      deadline: "Upcoming Q3",
      tag: "Sponsored Track",
      description: "48-hour virtual sprint focused on applied AI, infrastructure tools, and open protocols.",
      linkText: "View Hackathon Brief",
      href: "/collaborate",
    },
    {
      id: "opp-02",
      title: "Campus Community Lead Cohort",
      category: "Leadership Program",
      organizer: "FLUXON Ecosystem",
      deadline: "Rolling Applications",
      tag: "Fellowship",
      description: "Represent FLUXON at your university: bring hackathon sponsorships and industry speakers to your campus.",
      linkText: "Apply as Campus Partner",
      href: "/collaborate",
    },
    {
      id: "opp-03",
      title: "Technical Mentorship Exchange",
      category: "Mentorship",
      organizer: "Industry Network",
      deadline: "Bi-Weekly Cycles",
      tag: "Mentorship",
      description: "Pairing student project leads with staff software engineers for 1-on-1 code and architecture reviews.",
      linkText: "Join as Mentor / Mentee",
      href: "/collaborate",
    },
  ],
};
