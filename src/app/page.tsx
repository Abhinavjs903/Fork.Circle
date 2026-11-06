import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  Terminal,
  Trophy,
  Coins,
  Cpu,
  Users2,
  Sparkles,
  Building2,
  GraduationCap,
  Briefcase,
  Compass,
  Layers,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import SectionHeader from "@/components/ui/SectionHeader";
import BackgroundGrid from "@/components/shared/BackgroundGrid";
import HeroVisual from "@/components/home/HeroVisual";

export default function HomePage() {
  const offerings = [
    {
      icon: Trophy,
      index: "01",
      title: "Hackathon Support",
      summary:
        "End-to-end guidance for collegiate and independent organizers. From structuring prize tracks to acquiring sponsors and mobilizing builder participation.",
      href: "/collaboration-details#01",
    },
    {
      icon: Coins,
      index: "02",
      title: "Sponsorship & Partnerships",
      summary:
        "Direct bridge to technology corporations and developer tool companies offering monetary grants, cloud credits, and enterprise API access.",
      href: "/collaboration-details#02",
    },
    {
      icon: Users2,
      index: "03",
      title: "Community Collaborations",
      summary:
        "Cross-pollination across student computing clubs, open-source circles, and developer hubs to co-host hackathons and technical hack days.",
      href: "/collaboration-details#06",
    },
    {
      icon: Terminal,
      index: "04",
      title: "Industry Connections",
      summary:
        "Access to staff software architects, founders, venture associates, and keynote speakers eager to mentor and judge hackathon tracks.",
      href: "/collaboration-details#04",
    },
    {
      icon: Sparkles,
      index: "05",
      title: "Opportunities & Exposure",
      summary:
        "Amplify high-potential student prototypes to accelerator partners, corporate talent teams, and our dedicated social media channels.",
      href: "/collaboration-details#05",
    },
  ];

  const partnerTypes = [
    {
      title: "Hackathon Organizers",
      desc: "Collegiate societies & independent teams seeking sponsors, mentors, and attendee reach.",
      icon: Trophy,
    },
    {
      title: "Colleges & Universities",
      desc: "Computing departments & student councils looking to elevate campus developer culture.",
      icon: GraduationCap,
    },
    {
      title: "Technology Companies",
      desc: "Developer platforms & cloud companies looking to engage builder talent and drive adoption.",
      icon: Building2,
    },
    {
      title: "Startup Founders",
      desc: "Early-stage teams looking for talented student engineers and co-building hackathon tracks.",
      icon: Cpu,
    },
    {
      title: "Student Communities",
      desc: "Coding clubs, AI circles, and open-source groups seeking joint initiatives and cross-reach.",
      icon: Users2,
    },
    {
      title: "Industry Sponsors",
      desc: "DevRel teams & venture partners looking for authentic collegiate engineering partnerships.",
      icon: Briefcase,
    },
  ];

  const whyPillars = [
    {
      num: "01",
      title: "Sponsorship Friction Solved",
      body: "Most student organizers spend weeks cold-emailing generic corporate inboxes with zero replies. We provide direct access to verified DevRel partners and active sponsorship budgets.",
    },
    {
      num: "02",
      title: "Genuine Developer Focus",
      body: "We are strictly a builder collective. No spammy job recruitment boards or superficial certificate seminars. Everything we coordinate centers on shipping code and solving hard technical challenges.",
    },
    {
      num: "03",
      title: "Zero Exploitative Commercials",
      body: "FLUXON operates independently to uplift technology talent. We do not charge students for access, nor do we run predatory paywalled courses.",
    },
    {
      num: "04",
      title: "Curated Resource Network",
      body: "From free GPU cloud credits and API tokens to senior mentorship and venue logistics advice, our ecosystem pool accelerates hackathon preparation.",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <BackgroundGrid />

      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <Badge variant="cyan" showDot>
                  {siteConfig.heroSmallText}
                </Badge>
                <span className="hidden sm:inline font-mono text-[11px] text-offwhite-300 uppercase tracking-widest">
                  // {siteConfig.tagline}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.05] uppercase">
                {siteConfig.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-offwhite-300 leading-relaxed max-w-2xl font-normal">
                {siteConfig.heroDescription}
              </p>

              {/* Hero CTA Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button
                  href="/collaboration-details"
                  variant="primary"
                  size="lg"
                  showArrow
                >
                  Explore Collaborations
                </Button>
                <Button
                  href="/communities"
                  variant="secondary"
                  size="lg"
                >
                  Join the Community
                </Button>
              </div>

              {/* Micro specs / quick badges */}
              <div className="pt-6 border-t border-surface-border/60 flex flex-wrap items-center gap-y-2 gap-x-6 font-mono text-xs text-offwhite-300">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-electric" />
                  <span>COMMUNITY FIRST</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-neon" />
                  <span>VERIFIED SPONSORS</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white/60" />
                  <span>NON-COMMERCIAL PEDAGOGY</span>
                </div>
              </div>
            </div>

            {/* Right Hero Column: Editorial Visual */}
            <div className="lg:col-span-5">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION A: INTRODUCTION */}
      <section className="py-20 md:py-28 border-b border-surface-border bg-surface/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric block mb-3">
                // 01. INTRODUCTION
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">
                An Ecosystem Built for Meaningful Connections.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6 text-offwhite-200 text-base sm:text-lg leading-relaxed">
              <p>
                The developer landscape is fragmented. Brilliant students and
                hackathon organizers spend months battling logistics, hunting down
                sponsorship leads, and struggling for industry visibility.
                Simultaneously, technology companies and startups actively search for
                genuine builders, yet are inundated with generic marketing noise.
              </p>
              <p className="text-offwhite-300">
                <strong className="text-white font-semibold">FLUXON</strong> is the
                independent bridge. We do not sell courses, and we are not a generic
                job board. We exist to align resources, unlock sponsorship capital,
                and connect organizers with industry mentors who care about engineering
                excellence.
              </p>
              <div className="pt-2 flex items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-electric hover:text-white transition-colors group"
                >
                  <span>Read Our Mission & Values</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION B: WHAT WE DO */}
      <section className="py-20 md:py-28 border-b border-surface-border relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            category="CAPABILITIES"
            title="WHAT WE DO"
            description="We equip hackathon organizers, colleges, and developer collectives with the exact operational backing they need to execute world-class initiatives."
            align="split"
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerings.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.index}
                  className="bg-surface border border-surface-border p-8 flex flex-col justify-between group hover:border-cyan-electric/60 transition-all duration-300 relative editorial-box"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                        // {item.index}
                      </span>
                      <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-white group-hover:text-cyan-electric group-hover:border-cyan-electric/40 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-electric transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-offwhite-300 text-sm leading-relaxed mb-6">
                      {item.summary}
                    </p>
                  </div>

                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-offwhite-200 group-hover:text-cyan-electric transition-colors pt-4 border-t border-surface-border"
                  >
                    <span>Read Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              );
            })}

            {/* Quick Summary Card */}
            <div className="bg-surface-elevated border border-surface-border p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-offwhite-300">
                  // FULL BREAKDOWN
                </span>
                <h3 className="text-xl font-bold text-white mt-4 mb-3">
                  Comprehensive Collaboration Details
                </h3>
                <p className="text-offwhite-300 text-sm leading-relaxed">
                  Review all six specialized tracks, deliverable specifications, and
                  our 5-step collaboration process.
                </p>
              </div>
              <div className="pt-6">
                <Button
                  href="/collaboration-details"
                  variant="cyan-ghost"
                  size="md"
                  showArrow
                  className="w-full"
                >
                  Explore All Tracks
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION C: WHY FLUXON */}
      <section className="py-20 md:py-28 border-b border-surface-border bg-surface/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="03"
            category="THE FLUXON ADVANTAGE"
            title="WHY FLUXON"
            description="Connecting organizers, corporate sponsors, and developer communities through an aligned, non-commercial framework."
            align="split"
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyPillars.map((pillar) => (
              <div
                key={pillar.num}
                className="p-8 bg-surface border border-surface-border relative hover:border-white/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-sm font-bold text-cyan-electric">
                    [{pillar.num}]
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-offwhite-300 text-sm sm:text-base leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTION D: COLLABORATION PREVIEW */}
      <section className="py-20 md:py-28 border-b border-surface-border relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="04"
            category="PARTNERSHIP SCOPE"
            title="WHO WE COLLABORATE WITH"
            description="FLUXON welcomes collaboration inquiries from across the tech landscape. We design customized frameworks suited to your goals."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnerTypes.map((type, i) => {
              const Icon = type.icon;
              return (
                <div
                  key={type.title}
                  className="p-6 bg-surface border border-surface-border hover:border-cyan-electric/50 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-electric">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-xs text-offwhite-300 uppercase">
                      TYPE // 0{i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {type.title}
                  </h3>
                  <p className="text-offwhite-300 text-xs sm:text-sm leading-relaxed">
                    {type.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 bg-surface-elevated border border-surface-border flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-lg font-bold text-white">
                Ready to organize an event or sponsor builders?
              </h4>
              <p className="text-sm text-offwhite-300 mt-1">
                Fill out our structured inquiry form and our partnerships team will
                respond within 48 hours.
              </p>
            </div>
            <Button
              href="/collaborate"
              variant="primary"
              size="md"
              showArrow
            >
              Start Collaboration
            </Button>
          </div>
        </div>
      </section>

      {/* 6. SECTION E: COMMUNITY PREVIEW */}
      <section className="py-20 md:py-28 border-b border-surface-border bg-surface/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                // 05. COMMUNITY ECOSYSTEM
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
                Where Genuine Builders Gather.
              </h2>
              <p className="text-offwhite-300 text-base sm:text-lg leading-relaxed">
                Connect with student developers, open-source hackers, hackathon
                winners, and collegiate leaders. We maintain an active WhatsApp
                builder circle dedicated to code reviews, hackathon updates, and
                peer-to-peer technical mentorship.
              </p>
              <div className="space-y-3 font-mono text-xs text-offwhite-200">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-cyan-electric shrink-0" />
                  <span>Curated developer discussions with zero marketing spam</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-cyan-electric shrink-0" />
                  <span>Early access to hackathon registrations and travel grants</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-cyan-electric shrink-0" />
                  <span>Direct introductions to mentors and industry partners</span>
                </div>
              </div>
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Button
                  href={siteConfig.socials.whatsapp}
                  external
                  variant="primary"
                  size="md"
                  showArrow
                >
                  Join WhatsApp Community
                </Button>
                <Button
                  href="/communities"
                  variant="secondary"
                  size="md"
                >
                  Explore Communities Page
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-8 bg-surface border border-surface-border editorial-box relative">
                <div className="flex items-center justify-between border-b border-surface-border pb-4 mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                    COMMUNITY_TERMINAL // LIVE
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[11px] text-offwhite-300">
                    <span className="w-2 h-2 rounded-full bg-cyan-electric animate-pulse" />
                    ONLINE
                  </span>
                </div>
                <div className="space-y-4 font-mono text-xs">
                  <div className="p-3 bg-surface-elevated border border-surface-border/60">
                    <div className="text-cyan-neon mb-1 font-semibold">
                      // HACKATHON_SIGNAL
                    </div>
                    <div className="text-offwhite-200">
                      Sponsorship track opened for campus builders: AI Agent Tooling &
                      Distributed Databases.
                    </div>
                  </div>
                  <div className="p-3 bg-surface-elevated border border-surface-border/60">
                    <div className="text-cyan-electric mb-1 font-semibold">
                      // MENTOR_SYNC
                    </div>
                    <div className="text-offwhite-200">
                      Staff Engineer hosting systems architecture review session for
                      upcoming inter-collegiate build day.
                    </div>
                  </div>
                  <div className="p-3 bg-surface-elevated border border-surface-border/60">
                    <div className="text-offwhite-300 mb-1 font-semibold">
                      // CAMPUS_CLUBS
                    </div>
                    <div className="text-offwhite-200">
                      4 college societies synced for shared hackathon calendar.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SECTION F: FINAL CTA */}
      <section className="py-24 md:py-36 relative overflow-hidden bg-gradient-to-b from-surface/40 to-canvas">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <Badge variant="cyan" showDot className="mx-auto">
            COLLABORATION READY
          </Badge>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
            LET&apos;S BUILD SOMETHING TOGETHER.
          </h2>

          <p className="text-offwhite-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Whether you are organizing a national hackathon, seeking sponsors for
            your campus society, or representing an industry brand eager to reach
            builders, we are ready to collaborate.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="/collaborate"
              variant="primary"
              size="lg"
              showArrow
            >
              Submit Collaboration Request
            </Button>
            <Button
              href="/connect"
              variant="secondary"
              size="lg"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
