import React from "react";
import Link from "next/link";
import {
  Trophy,
  Coins,
  Gift,
  Mic,
  Megaphone,
  Network,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import BackgroundGrid from "@/components/shared/BackgroundGrid";

export const metadata = {
  title: "Collaboration Details — How Fork Circle Empowers Tech Initiatives",
  description:
    "Detailed breakdown of Fork Circle's 6 collaboration tracks: Hackathon support, monetary sponsorship, in-kind resources, speakers, promotion, and college partnerships.",
};

export default function CollaborationDetailsPage() {
  const iconMap: Record<string, React.ElementType> = {
    "01": Trophy,
    "02": Coins,
    "03": Gift,
    "04": Mic,
    "05": Megaphone,
    "06": Network,
  };

  return (
    <div className="relative overflow-hidden py-12 md:py-20">
      <BackgroundGrid />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32">
        {/* Page Hero Header */}
        <section className="space-y-6 max-w-4xl border-b border-surface-border pb-16">
          <div className="flex items-center gap-3">
            <Badge variant="cyan" showDot>
              SERVICE SPECIFICATIONS
            </Badge>
            <span className="font-mono text-xs uppercase tracking-widest text-offwhite-300">
              // COLLABORATION ARCHITECTURE
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
            HOW Fork Circle SUPPORTS PARTNERS.
          </h1>

          <p className="text-lg sm:text-xl text-offwhite-300 leading-relaxed max-w-3xl">
            A comprehensive, transparent breakdown of our six collaboration tracks.
            Whether you need capital, cloud tools, prominent keynote speakers, or
            pan-regional event visibility, we provide actionable, structured
            support.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <Button href="/collaborate" variant="primary" size="md" showArrow>
              Submit Collaboration Request
            </Button>
            <Button
              href="#how-it-works"
              variant="secondary"
              size="md"
            >
              View 5-Step Process
            </Button>
          </div>
        </section>

        {/* 6 EDITORIAL OFFERING SECTIONS */}
        <section className="space-y-16">
          <div className="border-b border-surface-border pb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric block mb-2">
              // CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
              THE 6 COLLABORATION TRACKS
            </h2>
          </div>

          <div className="space-y-12">
            {siteConfig.collaborationOfferings.map((offering) => {
              const Icon = iconMap[offering.index] || Trophy;

              return (
                <div
                  key={offering.index}
                  id={offering.index}
                  className="p-8 sm:p-12 bg-surface border border-surface-border relative editorial-box hover:border-cyan-electric/50 transition-colors"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Track Info */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-electric">
                          TRACK // {offering.index}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-wider text-offwhite-300">
                          {offering.idealFor}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-electric shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                          {offering.title}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base font-mono text-cyan-neon">
                        {offering.shortSummary}
                      </p>

                      <p className="text-offwhite-300 text-sm sm:text-base leading-relaxed pt-2">
                        {offering.description}
                      </p>

                      <div className="pt-4">
                        <Button
                          href={`/collaborate?type=${encodeURIComponent(
                            offering.title
                          )}`}
                          variant="outline"
                          size="sm"
                          showArrow
                        >
                          Request This Track
                        </Button>
                      </div>
                    </div>

                    {/* Deliverables Checklist */}
                    <div className="lg:col-span-5 bg-surface-elevated p-6 border border-surface-border space-y-4">
                      <div className="flex items-center justify-between border-b border-surface-border pb-3">
                        <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                          KEY DELIVERABLES
                        </span>
                        <Sparkles className="w-4 h-4 text-cyan-neon" />
                      </div>

                      <ul className="space-y-3 font-mono text-xs text-offwhite-200">
                        {offering.deliverables.map((deliv, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-cyan-electric shrink-0 mt-0.5" />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* HOW COLLABORATION WORKS */}
        <section
          id="how-it-works"
          className="border-y border-surface-border py-20 bg-surface/20 space-y-16"
        >
          <SectionHeader
            index="07"
            category="WORKFLOW PROTOCOL"
            title="HOW COLLABORATION WORKS"
            description="Our structured 5-step operational framework ensures clarity, alignment, and reliable execution for all parties."
            align="split"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {siteConfig.collaborationSteps.map((stepItem, index) => (
              <div
                key={stepItem.step}
                className="p-6 bg-surface border border-surface-border flex flex-col justify-between relative group hover:border-cyan-electric/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-cyan-electric font-bold">
                      STEP {stepItem.step}
                    </span>
                    <span className="font-mono text-[10px] text-offwhite-300">
                      0{index + 1}/05
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {stepItem.title}
                  </h4>
                  <p className="text-xs text-offwhite-300 leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-surface-border flex items-center justify-between text-[10px] font-mono text-offwhite-300">
                  <span>STATUS</span>
                  <span className="text-cyan-neon">READY</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA LINKING TO COLLABORATE */}
        <section className="text-center py-12 space-y-8 max-w-3xl mx-auto">
          <Badge variant="cyan" showDot className="mx-auto">
            START YOUR INITIATIVE
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight uppercase">
            HAVE AN EVENT OR PARTNERSHIP READY?
          </h2>
          <p className="text-offwhite-300 text-base sm:text-lg">
            Let’s discuss how Fork Circle can connect you with sponsors, mentors,
            and an active developer audience.
          </p>
          <div className="pt-2">
            <Button href="/collaborate" variant="primary" size="lg" showArrow>
              Proceed to Collaboration Form
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
