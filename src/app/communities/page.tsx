import React from "react";
import Link from "next/link";
import {
  MessageSquare,
  Users2,
  Trophy,
  Terminal,
  Compass,
  ArrowUpRight,
  ExternalLink,
  Shield,
  Layers,
  Sparkles,
  Calendar,
  Tag,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import BackgroundGrid from "@/components/shared/BackgroundGrid";

export const metadata = {
  title: "Communities — Developer & Hackathon Ecosystem",
  description:
    "Explore Fork Circle's builder community: join our WhatsApp group, connect with collegiate clubs, and explore upcoming hackathon initiatives.",
};

export default function CommunitiesPage() {
  return (
    <div className="relative overflow-hidden py-12 md:py-20">
      <BackgroundGrid />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32">
        {/* Page Hero Header */}
        <section className="space-y-6 max-w-4xl border-b border-surface-border pb-16">
          <div className="flex items-center gap-3">
            <Badge variant="cyan" showDot>
              COMMUNITY DIRECTORY
            </Badge>
            <span className="font-mono text-xs uppercase tracking-widest text-offwhite-300">
              // BUILDER NETWORK
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
            AN OPEN ECOSYSTEM FOR BUILDERS.
          </h1>

          <p className="text-lg sm:text-xl text-offwhite-300 leading-relaxed max-w-3xl">
            Fork Circle connects individual developers, university computing clubs,
            hackathon squads, and industry mentors. Discover partner communities,
            browse active opportunities, and join our builder circle.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <Button
              href={siteConfig.socials.whatsapp}
              external
              variant="primary"
              size="lg"
              showArrow
            >
              Join WhatsApp Builder Community
            </Button>
            <Button
              href="/collaborate"
              variant="secondary"
              size="lg"
            >
              Register Your Campus Club
            </Button>
          </div>
        </section>

        {/* SECTION A: JOIN OUR COMMUNITY (PROMINENT WHATSAPP CTA) */}
        <section className="p-8 sm:p-14 bg-surface border border-surface-border editorial-box relative overflow-hidden">
          {/* Subtle warm amber background accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/[0.03] rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-neon animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-neon">
                  OFFICIAL COMMUNITY CHANNEL
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
                JOIN THE Fork Circle WHATSAPP COMMUNITY
              </h2>
              <p className="text-offwhite-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                Our primary real-time communication channel. Share prototypes, find
                hackathon teammates, get direct sponsor announcements, and
                receive mentorship from engineering professionals.
              </p>
              <div className="pt-2 font-mono text-xs text-offwhite-300">
                STRICT SPAM-FREE POLICY // CURATED FOR BUILDERS & STUDENTS
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
              <Button
                href={siteConfig.socials.whatsapp}
                external
                variant="primary"
                size="xl"
                showArrow
                className="w-full sm:w-auto"
              >
                Join WhatsApp Group
              </Button>
              <span className="font-mono text-[11px] text-offwhite-300 text-center lg:text-right">
                Free & Open Access for All Verified Builders
              </span>
            </div>
          </div>
        </section>

        {/* SECTION B: DEVELOPER NETWORK */}
        <section className="space-y-12 border-b border-surface-border pb-24">
          <SectionHeader
            index="01"
            category="BUILDER GUILDS"
            title="DEVELOPER NETWORK"
            description="A dedicated space for developers, students, and engineers across multiple specializations to interact, exchange architectures, and ship side projects."
            align="split"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-surface border border-surface-border space-y-4">
              <Terminal className="w-8 h-8 text-cyan-electric" />
              <h3 className="text-xl font-bold text-white">Full-Stack & Systems</h3>
              <p className="text-sm text-offwhite-300 leading-relaxed">
                Modern web architectures, distributed systems, Rust, Go, TypeScript,
                and high-throughput backends.
              </p>
              <div className="pt-2 font-mono text-xs text-cyan-neon">
                // ACTIVE CODE REVIEWS
              </div>
            </div>

            <div className="p-8 bg-surface border border-surface-border space-y-4">
              <Sparkles className="w-8 h-8 text-cyan-neon" />
              <h3 className="text-xl font-bold text-white">AI & Emerging Tech</h3>
              <p className="text-sm text-offwhite-300 leading-relaxed">
                Applied LLMs, agents, computer vision, frontier model APIs, and
                autonomous engineering tools.
              </p>
              <div className="pt-2 font-mono text-xs text-cyan-neon">
                // PROTOTYPING & WORKSHOPS
              </div>
            </div>

            <div className="p-8 bg-surface border border-surface-border space-y-4">
              <Layers className="w-8 h-8 text-offwhite-100" />
              <h3 className="text-xl font-bold text-white">Open Source Guild</h3>
              <p className="text-sm text-offwhite-300 leading-relaxed">
                Collaborative contributions to public tooling, developer utilities,
                and community-maintained frameworks.
              </p>
              <div className="pt-2 font-mono text-xs text-cyan-neon">
                // PEER PULL REQUESTS
              </div>
            </div>
          </div>
        </section>

        {/* SECTION C: HACKATHON ECOSYSTEM */}
        <section className="space-y-12 border-b border-surface-border pb-24">
          <SectionHeader
            index="02"
            category="COMPETITIVE CIRCUITS"
            title="HACKATHON ECOSYSTEM"
            description="Discover hackathons, connect with organizing teams, and find cross-disciplinary teammates for national and global build days."
            align="split"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 text-offwhite-200 leading-relaxed">
              <p>
                Hackathons are where theoretical CS knowledge transforms into
                shipped software. Fork Circle acts as an informational hub linking
                collegiate hackathons, virtual sprints, and corporate challenges.
              </p>
              <div className="space-y-3 font-mono text-xs">
                <div className="p-4 bg-surface border border-surface-border flex items-start gap-3">
                  <Trophy className="w-4 h-4 text-cyan-electric shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold block mb-0.5">
                      Sponsor Prize Tracks
                    </span>
                    <span className="text-offwhite-300">
                      Coordinated sponsorship challenges with verified prize bounties and compute credits.
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-surface border border-surface-border flex items-start gap-3">
                  <Users2 className="w-4 h-4 text-cyan-electric shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold block mb-0.5">
                      Teammate Matchmaking
                    </span>
                    <span className="text-offwhite-300">
                      Connect frontend specialists, ML engineers, and product designers into balanced hackathon teams.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-surface-elevated border border-surface-border editorial-box space-y-6">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                  ORGANIZER PORTAL
                </span>
                <span className="font-mono text-xs text-offwhite-300">
                  FALL / SPRING CYCLES
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Are you hosting a hackathon?
              </h3>
              <p className="text-offwhite-300 text-sm leading-relaxed">
                Connect your hackathon with our network for sponsor introductions,
                promotional announcements, and experienced mentor judges.
              </p>
              <Button
                href="/collaborate?type=Hackathon%20Sponsorship"
                variant="primary"
                size="md"
                showArrow
              >
                Inquire Hackathon Support
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION D: PARTNER COMMUNITIES (CLEARLY LABELLED PLACEHOLDERS) */}
        <section className="space-y-12 border-b border-surface-border pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-border pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                  // 03. AFFILIATED HUBS
                </span>
                <Badge variant="outline">
                  CONFIGURABLE PLACEHOLDERS
                </Badge>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
                PARTNER COMMUNITIES
              </h2>
            </div>
            <p className="text-xs font-mono text-offwhite-300 max-w-sm">
              Note: Entries below represent pilot node frameworks. Confirmed partner clubs are updated dynamically.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.partnerCommunities.map((partner) => (
              <div
                key={partner.id}
                className="p-6 bg-surface border border-surface-border hover:border-cyan-electric/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-electric">
                      {partner.status}
                    </span>
                    <span className="font-mono text-[10px] text-offwhite-300">
                      {partner.region}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {partner.name}
                  </h3>
                  <div className="font-mono text-xs text-cyan-neon mb-3">
                    {partner.focus}
                  </div>
                  <p className="text-xs text-offwhite-300 leading-relaxed">
                    {partner.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-surface-border flex items-center justify-between font-mono text-[11px] text-offwhite-300">
                  <span>FRAMEWORK: ACTIVE</span>
                  <span className="text-cyan-electric">SYNCED</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-surface border border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-offwhite-300">
            <div>
              Lead a collegiate society or independent developer club? Add your hub to our network.
            </div>
            <Link
              href="/collaborate?type=College%20/%20Community%20Partnership"
              className="text-cyan-electric hover:underline whitespace-nowrap uppercase font-bold"
            >
              Affiliate Your Club →
            </Link>
          </div>
        </section>

        {/* SECTION E: COMMUNITY OPPORTUNITIES */}
        <section className="space-y-12">
          <SectionHeader
            index="04"
            category="CURATED BULLETIN"
            title="COMMUNITY OPPORTUNITIES"
            description="Selected hackathons, builder grants, and fellowship openings curated for members of the Fork Circle ecosystem."
            align="split"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.communityOpportunities.map((opp) => (
              <div
                key={opp.id}
                className="p-8 bg-surface border border-surface-border hover:border-cyan-electric/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="cyan">{opp.tag}</Badge>
                    <span className="font-mono text-xs text-offwhite-300">
                      {opp.deadline}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {opp.title}
                  </h3>
                  <div className="font-mono text-xs text-offwhite-300 mb-4">
                    Organized by: {opp.organizer}
                  </div>
                  <p className="text-sm text-offwhite-300 leading-relaxed mb-6">
                    {opp.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-surface-border">
                  <Button
                    href={opp.href}
                    variant="outline"
                    size="sm"
                    showArrow
                    className="w-full"
                  >
                    {opp.linkText}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
