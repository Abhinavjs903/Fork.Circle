import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Linkedin,
  Instagram,
  MessageSquare,
  Twitter,
  Github,
  MapPin,
  Building,
  GraduationCap,
  ArrowUpRight,
  ShieldCheck,
  Send,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import BackgroundGrid from "@/components/shared/BackgroundGrid";

export const metadata = {
  title: "Connect — Team, Institutional Associations & Direct Channels",
  description:
    "Get in touch with the Fork Circle team. Connect via email, WhatsApp, LinkedIn, or explore our institutional associations.",
};

export default function ConnectPage() {
  return (
    <div className="relative overflow-hidden py-12 md:py-20">
      <BackgroundGrid />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32">
        {/* Page Hero Header */}
        <section className="space-y-6 max-w-4xl border-b border-surface-border pb-16">
          <div className="flex items-center gap-3">
            <Badge variant="cyan" showDot>
              DIRECT CHANNELS
            </Badge>
            <span className="font-mono text-xs uppercase tracking-widest text-offwhite-300">
              // CONNECT WITH Fork Circle
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
            GET IN TOUCH WITH THE COLLECTIVE.
          </h1>

          <p className="text-lg sm:text-xl text-offwhite-300 leading-relaxed max-w-3xl">
            Whether you are discussing a sponsorship opportunity, proposing a
            collegiate partnership, or looking to join our builder network, we
            welcome direct dialogue.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <Button
              href={`mailto:${siteConfig.contact.officialEmail}`}
              external
              variant="primary"
              size="md"
              showArrow
            >
              Email Partnerships Team
            </Button>
            <Button
              href={siteConfig.socials.whatsapp}
              external
              variant="secondary"
              size="md"
              showArrow
            >
              Join WhatsApp Hub
            </Button>
          </div>
        </section>

        {/* SECTION D: OFFICIAL CONTACT & DIRECT EMAIL CHANNELS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-surface-border pb-24">
          <div className="p-8 bg-surface border border-surface-border hover:border-cyan-electric/40 transition-colors flex flex-col justify-between">
            <div className="space-y-4">
              <Mail className="w-6 h-6 text-cyan-electric" />
              <h3 className="text-lg font-bold text-white">General Inquiries</h3>
              <p className="text-xs text-offwhite-300 leading-relaxed">
                General questions regarding community activities, builder meetups, and ecosystem guidelines.
              </p>
            </div>
            <a
              href={`mailto:${siteConfig.contact.officialEmail}`}
              className="mt-6 font-mono text-xs text-cyan-electric hover:underline block truncate"
            >
              {siteConfig.contact.officialEmail}
            </a>
          </div>

          <div className="p-8 bg-surface border border-surface-border hover:border-cyan-electric/40 transition-colors flex flex-col justify-between">
            <div className="space-y-4">
              <Building className="w-6 h-6 text-cyan-neon" />
              <h3 className="text-lg font-bold text-white">Sponsorship & DevRel</h3>
              <p className="text-xs text-offwhite-300 leading-relaxed">
                Corporate sponsorship inquiries, hackathon prize funding, and developer relations partnerships.
              </p>
            </div>
            <a
              href={`mailto:${siteConfig.contact.sponsorshipEmail}`}
              className="mt-6 font-mono text-xs text-cyan-neon hover:underline block truncate"
            >
              {siteConfig.contact.sponsorshipEmail}
            </a>
          </div>

          <div className="p-8 bg-surface border border-surface-border hover:border-cyan-electric/40 transition-colors flex flex-col justify-between">
            <div className="space-y-4">
              <MapPin className="w-6 h-6 text-offwhite-100" />
              <h3 className="text-lg font-bold text-white">Ecosystem Presence</h3>
              <p className="text-xs text-offwhite-300 leading-relaxed">
                Operating across leading technology hubs with digital-first community chapters worldwide.
              </p>
            </div>
            <div className="mt-6 font-mono text-xs text-offwhite-200">
              {siteConfig.contact.location}
            </div>
          </div>
        </section>

        {/* SECTION A: TEAM */}
        <section className="space-y-12 border-b border-surface-border pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-border pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                  // 01. CORE TEAM
                </span>
                <Badge variant="outline">PLACEHOLDERS</Badge>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
                PEOPLE BEHIND Fork Circle
              </h2>
            </div>
            <p className="text-xs font-mono text-offwhite-300 max-w-sm">
              * Representative placeholders pending final identity synchronization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-surface border border-surface-border hover:border-cyan-electric/40 transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Photo container */}
                <div className="relative aspect-square w-full bg-surface-elevated overflow-hidden border-b border-surface-border">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover grayscale contrast-125 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
                </div>

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-electric transition-colors">
                      {member.name}
                    </h3>
                    <div className="font-mono text-xs text-cyan-neon font-medium mt-0.5 mb-2">
                      {member.role}
                    </div>
                    <p className="text-xs text-offwhite-300 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  {/* LinkedIn / Social Links */}
                  <div className="pt-4 border-t border-surface-border flex items-center justify-between">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-offwhite-200 hover:text-cyan-electric transition-colors"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn Profile</span>
                      <ArrowUpRight className="w-3 h-3 text-offwhite-300" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION B: COLLEGE & INSTITUTIONAL ASSOCIATIONS */}
        <section className="space-y-12 border-b border-surface-border pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-border pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                  // 02. COLLABORATIVE REACH
                </span>
                <Badge variant="outline">AFFILIATION MATRIX</Badge>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
                COLLEGE & INSTITUTIONAL ASSOCIATIONS
              </h2>
            </div>
            <p className="text-xs font-mono text-offwhite-300 max-w-md">
              Disclaimer: Entries reflect collaborative student initiatives, event
              partnerships, and community affiliations; they do not imply official
              institutional endorsement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {siteConfig.institutionalPartners.map((item) => (
              <div
                key={item.id}
                className="p-8 bg-surface border border-surface-border hover:border-cyan-electric/40 transition-colors space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-cyan-electric font-semibold uppercase">
                    {item.category}
                  </span>
                  <Badge variant="cyan">{item.status}</Badge>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-cyan-neon shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.name}</h3>
                    <div className="font-mono text-xs text-offwhite-300 mt-0.5">
                      {item.location}
                    </div>
                  </div>
                </div>

                <div className="font-mono text-xs text-offwhite-200 bg-surface-elevated p-3 border border-surface-border">
                  <span className="text-cyan-electric">RELATIONSHIP: </span>
                  {item.relationship}
                </div>

                <p className="text-xs text-offwhite-300 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <div className="p-6 bg-surface-elevated border border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-white">
                Represent a college club, cell or computing society?
              </h4>
              <p className="text-xs text-offwhite-300 font-mono">
                Join our inter-collegiate affiliation network for sponsor sharing and speaker swaps.
              </p>
            </div>
            <Button
              href="/collaborate?type=College%20/%20Community%20Partnership"
              variant="primary"
              size="md"
              showArrow
            >
              Propose College Affiliation
            </Button>
          </div>
        </section>

        {/* SECTION C: SOCIAL LINKS HUB */}
        <section className="space-y-12">
          <SectionHeader
            index="03"
            category="OFFICIAL CHANNELS"
            title="CONNECT ON SOCIAL NETWORKS"
            description="Follow our ecosystem announcements, hackathon recaps, and sponsor partnership spotlights across all major networks."
            align="split"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* WhatsApp */}
            <a
              href={siteConfig.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-surface border border-surface-border hover:border-cyan-neon/60 group transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-neon group-hover:border-cyan-neon transition-colors">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-offwhite-300 group-hover:text-cyan-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-neon transition-colors">
                WhatsApp
              </h3>
              <p className="text-xs text-offwhite-300 mt-1">
                Real-time builder discussions, teammate matchmaking, announcements.
              </p>
            </a>

            {/* LinkedIn */}
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-surface border border-surface-border hover:border-cyan-electric/60 group transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-electric group-hover:border-cyan-electric transition-colors">
                  <Linkedin className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-offwhite-300 group-hover:text-cyan-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-electric transition-colors">
                LinkedIn
              </h3>
              <p className="text-xs text-offwhite-300 mt-1">
                Partnership releases, DevRel insights, corporate sponsor highlights.
              </p>
            </a>

            {/* Instagram */}
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-surface border border-surface-border hover:border-pink-500/60 group transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-pink-400 group-hover:border-pink-400 transition-colors">
                  <Instagram className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-offwhite-300 group-hover:text-pink-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-pink-400 transition-colors">
                Instagram
              </h3>
              <p className="text-xs text-offwhite-300 mt-1">
                Hackathon photo dumps, live build days, stories & student spotlights.
              </p>
            </a>

            {/* Email */}
            <a
              href={`mailto:${siteConfig.contact.officialEmail}`}
              className="p-6 bg-surface border border-surface-border hover:border-white/60 group transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-white group-hover:border-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-offwhite-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-electric transition-colors">
                Official Email
              </h3>
              <p className="text-xs text-offwhite-300 mt-1 truncate">
                {siteConfig.contact.officialEmail}
              </p>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
