import React from "react";
import Link from "next/link";
import {
  Trophy,
  GraduationCap,
  Building2,
  Cpu,
  Users2,
  Code2,
  Briefcase,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Badge from "@/components/ui/Badge";
import BackgroundGrid from "@/components/shared/BackgroundGrid";
import CollaborationForm from "@/components/collaborate/CollaborationForm";

export const metadata = {
  title: "Collaborate With Us — Partner & Hackathon Inquiries",
  description:
    "Submit a collaboration request to Fork Circle. We support hackathons, student clubs, colleges, startups, and tech sponsors.",
};

export default function CollaboratePage() {
  const eligiblePartners = [
    {
      num: "01",
      title: "Hackathon Organizers",
      desc: "Student teams or independent hackathon hosts seeking sponsorship acquisition, outreach, and judging panels.",
      icon: Trophy,
    },
    {
      num: "02",
      title: "Colleges and Universities",
      desc: "Computing departments, innovation hubs, and campus clubs seeking to launch flagship build days.",
      icon: GraduationCap,
    },
    {
      num: "03",
      title: "Technology Companies",
      desc: "Cloud, AI, and SaaS platforms looking to seed products, provide sandbox credits, and connect with builders.",
      icon: Building2,
    },
    {
      num: "04",
      title: "Startup Founders",
      desc: "Founders seeking technical hackathon tracks, beta testing cohorts, or engineering interns.",
      icon: Cpu,
    },
    {
      num: "05",
      title: "Student Communities",
      desc: "Independent coding clubs and regional developer circles looking for cross-promotion and shared mentors.",
      icon: Users2,
    },
    {
      num: "06",
      title: "Developer Platforms",
      desc: "Dev tools, database providers, and API platforms seeking developer adoption and hackathon workshops.",
      icon: Code2,
    },
    {
      num: "07",
      title: "Potential Sponsors",
      desc: "Corporate DevRel teams and venture funds looking to support grassroots technical talent.",
      icon: Briefcase,
    },
  ];

  return (
    <div className="relative overflow-hidden py-12 md:py-20">
      <BackgroundGrid />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 md:space-y-28">
        {/* Page Header */}
        <section className="space-y-6 max-w-4xl border-b border-surface-border pb-16">
          <div className="flex items-center gap-3">
            <Badge variant="cyan" showDot>
              INQUIRY PORTAL
            </Badge>
            <span className="font-mono text-xs uppercase tracking-widest text-offwhite-300">
              // COLLABORATE WITH Fork Circle
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
            HAVE AN IDEA? LET&apos;S MAKE IT HAPPEN.
          </h1>

          <p className="text-lg sm:text-xl text-offwhite-300 leading-relaxed max-w-3xl">
            Whether you are planning a campus hackathon, representing a developer
            platform looking for genuine builder traction, or leading a student
            computing society, Fork Circle is your execution partner.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6 font-mono text-xs text-offwhite-300">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-electric" />
              <span>48-Hour Response SLA</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-neon" />
              <span>Verified Ecosystem Backing</span>
            </div>
          </div>
        </section>

        {/* Who Can Collaborate Grid */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-border pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric block mb-2">
                // ELIGIBILITY
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">
                WE WELCOME INQUIRIES FROM
              </h2>
            </div>
            <Link
              href="/collaboration-details"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-electric hover:text-white transition-colors"
            >
              <span>See What We Deliver For Each Track</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {eligiblePartners.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="p-5 bg-surface border border-surface-border hover:border-cyan-electric/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-cyan-electric">
                        // {item.num}
                      </span>
                      <Icon className="w-4 h-4 text-offwhite-300" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-offwhite-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Custom CTA card */}
            <div className="p-5 bg-surface-elevated border border-surface-border flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-cyan-neon">
                  // BESPOKE
                </span>
                <h3 className="text-base font-bold text-white mt-4 mb-2">
                  Other Initiatives
                </h3>
                <p className="text-xs text-offwhite-300 leading-relaxed">
                  Have a creative technology collaboration that doesn&apos;t fit the
                  standard definitions? Choose &ldquo;Other&rdquo; in the form.
                </p>
              </div>
              <div className="pt-4 font-mono text-[11px] text-cyan-electric">
                FAST ROUTING →
              </div>
            </div>
          </div>
        </section>

        {/* Form and Submission Instructions Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-surface-border pt-16">
          {/* Left instructions panel */}
          <div className="lg:col-span-5 space-y-8 sticky top-28">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric block">
                // SUBMISSION PROTOCOL
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white uppercase">
                What Happens Next?
              </h2>
              <p className="text-offwhite-300 text-sm leading-relaxed">
                We review every submission carefully. To help us route your
                request to the right partnerships lead, provide clear context
                about your goals and dates.
              </p>
            </div>

            <div className="space-y-4 font-mono text-xs text-offwhite-200">
              <div className="p-4 bg-surface border border-surface-border space-y-1">
                <div className="text-cyan-electric font-semibold">
                  STEP 01: SUBMIT DETAILS
                </div>
                <div className="text-offwhite-300">
                  Fill in your organization details and collaboration requirements.
                </div>
              </div>

              <div className="p-4 bg-surface border border-surface-border space-y-1">
                <div className="text-cyan-neon font-semibold">
                  STEP 02: REVIEW & TRIAGE
                </div>
                <div className="text-offwhite-300">
                  Our ecosystem team analyzes requirements and checks sponsor pipeline availability.
                </div>
              </div>

              <div className="p-4 bg-surface border border-surface-border space-y-1">
                <div className="text-white font-semibold">
                  STEP 03: COLLABORATION SYNC
                </div>
                <div className="text-offwhite-300">
                  We schedule a brief 20-minute video or audio sync to finalize milestones and deliverables.
                </div>
              </div>
            </div>

            <div className="p-6 bg-surface-elevated border border-surface-border space-y-3 font-mono text-xs">
              <span className="text-offwhite-300 uppercase block">
                DIRECT INQUIRY HOTLINE
              </span>
              <div className="text-offwhite-200">
                Prefer direct email communication?
              </div>
              <a
                href={`mailto:${siteConfig.contact.partnershipsEmail}`}
                className="text-cyan-electric hover:underline block truncate font-semibold"
              >
                {siteConfig.contact.partnershipsEmail}
              </a>
            </div>
          </div>

          {/* Right form container */}
          <div className="lg:col-span-7">
            <CollaborationForm />
          </div>
        </section>
      </div>
    </div>
  );
}
