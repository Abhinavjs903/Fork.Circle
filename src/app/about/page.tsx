import React from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, Target, Shield, HeartHandshake, Zap, Globe2, Eye } from "lucide-react";
import { siteConfig } from "@/config/site";
import SectionHeader from "@/components/ui/SectionHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import BackgroundGrid from "@/components/shared/BackgroundGrid";

export const metadata = {
  title: "About — Independent Technology Community",
  description:
    "Learn why Fork Circle was founded, our mission to democratize technology opportunities, and the core values guiding our ecosystem.",
};

export default function AboutPage() {
  const valueIcons: Record<string, React.ElementType> = {
    Collaboration: HeartHandshake,
    Innovation: Zap,
    Accessibility: Globe2,
    Community: Compass,
    Execution: Target,
  };

  return (
    <div className="relative overflow-hidden py-12 md:py-20">
      <BackgroundGrid />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32">
        {/* Page Hero Header */}
        <section className="space-y-6 max-w-4xl border-b border-surface-border pb-16">
          <div className="flex items-center gap-3">
            <Badge variant="cyan" showDot>
              EDITORIAL MANIFESTO
            </Badge>
            <span className="font-mono text-xs uppercase tracking-widest text-offwhite-300">
              // ABOUT Fork Circle
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
            AN ECOSYSTEM BEYOND TRANSACTIONS.
          </h1>

          <p className="text-lg sm:text-xl text-offwhite-300 leading-relaxed max-w-3xl">
            Fork Circle is an independent technology community connecting builders,
            hackathon organizers, collegiate societies, startups, and industry
            collaborators to create tangible opportunities.
          </p>
        </section>

        {/* 1. OUR STORY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-b border-surface-border pb-24">
          <div className="lg:col-span-4 sticky top-28">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric block mb-2">
              // 01. GENESIS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
              OUR STORY
            </h2>
            <div className="mt-4 font-mono text-xs text-offwhite-300">
              [ THE DISCONNECTED REALITY OF STUDENT TECH ]
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6 text-offwhite-200 text-base sm:text-lg leading-relaxed">
            <p className="text-xl text-white font-medium leading-relaxed">
              Every academic year, thousands of eager student developers organize
              hackathons, conduct coding workshops, and build ambitious software
              projects. Yet, an overwhelming majority operate in complete isolation.
            </p>

            <p>
              Organizers are forced to exhaust their energy cold-messaging hundreds
              of corporations for modest sponsorship sums. Industry leaders and
              DevRel representatives genuinely want to engage collegiate builders,
              yet find themselves wading through generic sponsorship templates with no
              track record of delivery. Meanwhile, talented student engineers lack
              access to the cloud infrastructure, API credits, and hands-on senior
              mentorship needed to transition prototypes into real products.
            </p>

            <p>
              <strong className="text-white">Fork Circle was conceived to dismantle these silos.</strong> We
              stepped in not as a commercial academy or a recruitment agency, but as
              a collaborative ecosystem backbone. We exist to coordinate meaningful
              partnerships, curate verified sponsor relationships, and connect
              builders directly to the technical resources they deserve.
            </p>

            <div className="p-6 bg-surface border-l-2 border-cyan-electric border-y border-r border-surface-border my-8 space-y-2">
              <span className="font-mono text-xs text-cyan-electric uppercase tracking-widest block">
                CORE PRINCIPLE
              </span>
              <p className="font-mono text-sm text-offwhite-100">
                &ldquo;We measure our success not by inflated social follower
                counts or commercial tuition fees, but by the number of hackathons
                funded, developer partnerships created, and prototypes successfully
                shipped.&rdquo;
              </p>
            </div>
          </div>
        </section>

        {/* 2. MISSION & VISION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-surface-border pb-24">
          {/* Mission */}
          <div className="p-8 sm:p-10 bg-surface border border-surface-border relative editorial-box flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                  // 02. PURPOSE
                </span>
                <Target className="w-6 h-6 text-cyan-electric" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white uppercase tracking-tight">
                OUR MISSION
              </h3>
              <p className="text-lg text-offwhite-200 leading-relaxed">
                To make technology opportunities, resources and industry
                connections accessible to emerging builders and communities.
              </p>
              <p className="text-sm text-offwhite-300 leading-relaxed">
                We believe geographic boundaries or institutional tier shouldn’t
                dictate whether a developer gets access to mentorship, cloud compute,
                or funding. Our mission is to bridge this gap through structured
                ecosystem support.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-surface-border font-mono text-xs text-offwhite-300 flex items-center justify-between">
              <span>TARGET: ACCESSIBILITY</span>
              <span className="text-cyan-electric">ACTIVE CRITERIA</span>
            </div>
          </div>

          {/* Vision */}
          <div className="p-8 sm:p-10 bg-surface border border-surface-border relative editorial-box flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-neon">
                  // 03. HORIZON
                </span>
                <Eye className="w-6 h-6 text-cyan-neon" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white uppercase tracking-tight">
                OUR VISION
              </h3>
              <p className="text-lg text-offwhite-200 leading-relaxed">
                To create a collaborative ecosystem where talent, ideas,
                resources and opportunities meet.
              </p>
              <p className="text-sm text-offwhite-300 leading-relaxed">
                A connected ecosystem where any passionate builder can effortlessly
                discover collaborative hackathons, join active developer collectives,
                and showcase their capabilities to industry leaders eager to support
                them.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-surface-border font-mono text-xs text-offwhite-300 flex items-center justify-between">
              <span>TARGET: ECOSYSTEM CONVERGENCE</span>
              <span className="text-cyan-neon">LONG-TERM GOAL</span>
            </div>
          </div>
        </section>

        {/* 3. OUR VALUES */}
        <section className="space-y-16 border-b border-surface-border pb-24">
          <SectionHeader
            index="04"
            category="GUIDING PRINCIPLES"
            title="OUR VALUES"
            description="The foundational standards that steer every partnership, hackathon track, and community initiative at Fork Circle."
            align="split"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.values.map((val, idx) => {
              const Icon = valueIcons[val.title] || Shield;
              return (
                <div
                  key={val.title}
                  className="bg-surface border border-surface-border p-8 hover:border-cyan-electric/50 transition-all flex flex-col justify-between relative group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                        // 0{idx + 1}
                      </span>
                      <div className="w-9 h-9 bg-surface-elevated border border-surface-border flex items-center justify-center text-offwhite-300 group-hover:text-cyan-electric group-hover:border-cyan-electric/40 transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-electric transition-colors">
                      {val.title}
                    </h3>
                    <div className="font-mono text-xs text-cyan-neon mb-4">
                      {val.tagline}
                    </div>
                    <p className="text-offwhite-300 text-sm leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Ethos Callout */}
            <div className="bg-surface-elevated border border-surface-border p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                  // BOUNDARY DEFINITION
                </span>
                <h3 className="text-xl font-bold text-white mt-4 mb-2">
                  What Fork Circle is NOT
                </h3>
                <ul className="text-xs text-offwhite-300 space-y-2 mt-4 font-mono">
                  <li className="flex items-center gap-2">
                    <span className="text-red-400">✕</span> Not a paid coding bootcamp
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-400">✕</span> Not an automated job scraper
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-400">✕</span> Not a commercial seminar racket
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-electric">✓</span> Strictly an authentic builder community
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CALL TO ACTION */}
        <section className="text-center py-12 space-y-8 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight uppercase">
            WANT TO SHAPE THIS ECOSYSTEM WITH US?
          </h2>
          <p className="text-offwhite-300 text-base sm:text-lg">
            Whether you are a student leader, startup engineer, or hackathon
            enthusiast, explore how we can support your vision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Button href="/collaborate" variant="primary" size="lg" showArrow>
              Partner With Us
            </Button>
            <Button href="/communities" variant="secondary" size="lg">
              Explore Community Hubs
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
