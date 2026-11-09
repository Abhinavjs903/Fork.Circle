"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Trophy,
  Coins,
  Sparkles,
  Users2,
  GraduationCap,
  Building2,
  Cpu,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Linkedin,
  Instagram,
  Twitter,
  Github,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import BackgroundGrid from "@/components/shared/BackgroundGrid";
import HeroVisual from "@/components/home/HeroVisual";
import InteractiveNetwork, {
  type NetworkNode,
} from "@/components/home/InteractiveNetwork";
import TiltCard from "@/components/home/TiltCard";
import { cn } from "@/lib/utils";

export interface StoryPanel {
  id: string;
  label: string;
  num: string;
  category: string;
}

export const STORY_PANELS: StoryPanel[] = [
  { id: "home", label: "Home", num: "01", category: "PROLOGUE" },
  { id: "about", label: "About", num: "02", category: "MANIFESTO" },
  { id: "what-we-do", label: "What We Do", num: "03", category: "CAPABILITIES" },
  { id: "ecosystem", label: "Ecosystem", num: "04", category: "NETWORK" },
  { id: "connect", label: "Connect", num: "05", category: "INITIATE" },
];

const ABOUT_NODES: NetworkNode[] = [
  { id: "builders", label: "Builders", x: 95, y: 30 },
  { id: "communities", label: "Communities", x: 295, y: 108 },
  { id: "fluxon", label: "FLUXON", x: 500, y: 68, central: true },
  { id: "hackathons", label: "Hackathons", x: 705, y: 108 },
  { id: "industry", label: "Industry", x: 905, y: 30 },
];

const ECOSYSTEM_NODES: NetworkNode[] = [
  { id: "organizers", label: "Hackathon Organizers", x: 95, y: 30 },
  { id: "colleges", label: "Colleges & Universities", x: 295, y: 108 },
  { id: "fluxon", label: "FLUXON", x: 500, y: 68, central: true },
  { id: "companies", label: "Technology Companies", x: 705, y: 108 },
  { id: "communities", label: "Student Communities", x: 905, y: 30 },
];

export function HorizontalExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeEcosystemNode, setActiveEcosystemNode] = useState<string | null>(
    null
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  activeIndexRef.current = activeIndex;

  const handleMagneticMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (
        event.pointerType !== "mouse" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const target = event.currentTarget.querySelector<HTMLElement>(
        ".magnetic-target"
      );
      if (!target) return;

      const bounds = target.getBoundingClientRect();
      const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) * 0.12;
      const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) * 0.12;
      target.style.transform = `translate(${Math.max(-8, Math.min(8, offsetX))}px, ${Math.max(-8, Math.min(8, offsetY))}px)`;
    },
    []
  );

  const resetMagnetic = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.currentTarget.querySelector<HTMLElement>(
      ".magnetic-target"
    );
    if (target) target.style.transform = "";
  };

  // Scroll to a specific panel
  const scrollToIndex = useCallback((index: number, smooth = true) => {
    const container = containerRef.current;
    const clampedIndex = Math.max(0, Math.min(STORY_PANELS.length - 1, index));
    const targetPanel = STORY_PANELS[clampedIndex];

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior =
      smooth && !prefersReducedMotion ? "smooth" : "auto";

    if (container && window.innerWidth >= 1024) {
      // Desktop horizontal scrolling
      container.scrollTo({
        left: clampedIndex * container.clientWidth,
        behavior,
      });
    } else {
      // Mobile vertical scrolling
      const targetEl = document.getElementById(targetPanel.id);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior });
      }
    }

    setActiveIndex(clampedIndex);

    // Update URL hash without polluting browser history stack
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${targetPanel.id}`);
      window.dispatchEvent(
        new CustomEvent("fluxon-panel-change", {
          detail: { index: clampedIndex, id: targetPanel.id },
        })
      );
    }
  }, []);

  // Sync scroll position on desktop native scrolling / snap
  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container || window.innerWidth < 1024) return;

    const newIndex = Math.round(container.scrollLeft / container.clientWidth);
    const clamped = Math.max(0, Math.min(STORY_PANELS.length - 1, newIndex));

    if (clamped !== activeIndexRef.current) {
      setActiveIndex(clamped);
      const targetPanel = STORY_PANELS[clamped];
      window.history.replaceState(null, "", `#${targetPanel.id}`);
      window.dispatchEvent(
        new CustomEvent("fluxon-panel-change", {
          detail: { index: clamped, id: targetPanel.id },
        })
      );
    }
  }, []);

  // Wheel interaction: Translates vertical mouse wheel to horizontal panel steps on desktop
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isLocked = false;
    let accumulator = 0;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;
    let unlockTimer: ReturnType<typeof setTimeout> | null = null;

    const onWheel = (e: WheelEvent) => {
      // Only execute on desktop viewport
      if (window.innerWidth < 1024) return;

      if (e.ctrlKey || e.shiftKey) return;

      // Allow natural horizontal trackpad swipes to pass directly to browser scroll engine
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }

      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select, [contenteditable='true']"))
      ) {
        return;
      }

      const direction = e.deltaY > 0 ? 1 : -1;
      const canMoveInDirection =
        direction > 0
          ? activeIndexRef.current < STORY_PANELS.length - 1
          : activeIndexRef.current > 0;
      if (!canMoveInDirection) return;

      e.preventDefault();

      if (isLocked) return;

      accumulator += e.deltaY;

      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        accumulator = 0;
      }, 150);

      const threshold = 40; // Intentional wheel notch / flick threshold
      if (Math.abs(accumulator) >= threshold) {
        const targetIndex = activeIndexRef.current + direction;

        if (targetIndex !== activeIndexRef.current) {
          isLocked = true;
          scrollToIndex(targetIndex);
          accumulator = 0;

          unlockTimer = setTimeout(() => {
            isLocked = false;
          }, 550); // Cooldown to preserve deliberate editorial slide transition
        }
      }
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", onWheel);
      if (resetTimer) clearTimeout(resetTimer);
      if (unlockTimer) clearTimeout(unlockTimer);
    };
  }, [scrollToIndex]);

  // Keyboard navigation: Left/Right arrows, PageUp/Down, Home/End
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Preserve keyboard navigation within editable controls.
      if (
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName))
      ) {
        return;
      }

      if (
        e.key === "ArrowRight" ||
        e.key === "ArrowDown" ||
        e.key === "PageDown"
      ) {
        e.preventDefault();
        scrollToIndex(activeIndexRef.current + 1);
      } else if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowUp" ||
        e.key === "PageUp"
      ) {
        e.preventDefault();
        scrollToIndex(activeIndexRef.current - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        scrollToIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        scrollToIndex(STORY_PANELS.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scrollToIndex]);

  // External navigation events (from Header or URL hash)
  useEffect(() => {
    const handleExternalNav = (
      e: CustomEvent<{ index?: number; id?: string }>
    ) => {
      if (typeof e.detail?.index === "number") {
        scrollToIndex(e.detail.index);
      } else if (e.detail?.id) {
        const idx = STORY_PANELS.findIndex((p) => p.id === e.detail.id);
        if (idx !== -1) scrollToIndex(idx);
      }
    };

    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      const idx = STORY_PANELS.findIndex((p) => p.id === hash);
      if (idx !== -1) scrollToIndex(idx);
    };

    window.addEventListener("fluxon-nav" as any, handleExternalNav);
    window.addEventListener("hashchange", handleHashChange);

    // Initial hash sync on load
    if (window.location.hash) {
      handleHashChange();
    }

    return () => {
      window.removeEventListener("fluxon-nav" as any, handleExternalNav);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [scrollToIndex]);

  // Window resize handler: Keep active slide aligned on desktop
  useEffect(() => {
    const handleResize = () => {
      const container = containerRef.current;
      if (container && window.innerWidth >= 1024) {
        container.scrollTo({
          left: activeIndexRef.current * container.clientWidth,
          behavior: "auto",
        });
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Mobile IntersectionObserver: Sync active section on mobile vertical scroll
  useEffect(() => {
    if (window.innerWidth >= 1024) return;

    const observers: IntersectionObserver[] = [];
    STORY_PANELS.forEach((panel, index) => {
      const el = document.getElementById(panel.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
              window.dispatchEvent(
                new CustomEvent("fluxon-panel-change", {
                  detail: { index, id: panel.id },
                })
              );
            }
          });
        },
        { threshold: 0.35 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      {/* Editorial Background Grid Layer */}
      <BackgroundGrid />

      {/* Main Container:
          - Desktop (lg+): Horizontal scrolling track with snap, hidden vertical scroll
          - Mobile (<lg): Vertically stacked natural document flow
      */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className={cn(
          "w-full h-full flex flex-col lg:flex-row",
          "lg:overflow-x-auto lg:overflow-y-hidden lg:snap-x-mandatory lg:no-scrollbar",
          "overscroll-x-contain"
        )}
        style={{ scrollBehavior: "smooth" }}
      >
        {/* ==================================================================== */}
        {/* 1. HOME PANEL */}
        {/* ==================================================================== */}
        <section
          id="home"
          className="w-full lg:w-screen lg:min-w-[100vw] lg:max-w-[100vw] lg:h-full shrink-0 flex flex-col justify-center snap-start-always px-4 sm:px-6 lg:px-12 xl:px-16 py-12 lg:py-4 relative"
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
              {/* Left Column: Brand & Messaging */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric font-semibold">
                    [ 01 // HOME ]
                  </span>
                  <Badge variant="cyan" showDot>
                    {siteConfig.heroSmallText}
                  </Badge>
                  <span className="hidden sm:inline font-mono text-[11px] text-offwhite-300 uppercase tracking-widest">
                    // {siteConfig.tagline}
                  </span>
                </div>

                <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-8xl xl:text-9xl font-extrabold text-white tracking-[-0.08em] leading-[0.85] uppercase">
                  FLUXON
                </h1>

                <p className="font-mono text-lg sm:text-xl md:text-2xl text-cyan-electric tracking-[0.12em] font-semibold">
                  BUILD. CONNECT. COLLABORATE.
                </p>

                <p className="text-sm sm:text-base md:text-lg text-offwhite-300 leading-relaxed max-w-xl font-normal">
                  An independent technology community connecting builders,
                  communities and industry through meaningful collaboration.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Button
                    onClick={() => scrollToIndex(1)}
                    variant="primary"
                    size="md"
                    showArrow
                    className="cursor-pointer"
                  >
                    Explore FLUXON
                  </Button>
                  <Button
                    href="/collaborate"
                    variant="secondary"
                    size="md"
                    showArrow
                  >
                    Collaborate With Us
                  </Button>
                </div>

                {/* Technical Micro Badges */}
                <div className="pt-4 border-t border-surface-border/60 flex flex-wrap items-center gap-y-2 gap-x-5 font-mono text-[11px] text-offwhite-300">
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

              {/* Right Column: Hero Visual Asset */}
              <div className="lg:col-span-5 w-full">
                <HeroVisual />
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 2. ABOUT PANEL */}
        {/* ==================================================================== */}
        <section
          id="about"
          className="w-full lg:w-screen lg:min-w-[100vw] lg:max-w-[100vw] lg:h-full shrink-0 flex flex-col justify-center snap-start-always px-4 sm:px-6 lg:px-12 xl:px-16 py-16 lg:py-4 relative bg-surface/25 border-t lg:border-t-0 lg:border-l border-surface-border"
        >
          <div className="max-w-7xl mx-auto w-full space-y-6 lg:space-y-8">
            {/* Panel Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-border pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric font-semibold block mb-2">
                  // 02. MANIFESTO
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase leading-[1.1]">
                  AN INDEPENDENT BRIDGE FOR BUILDERS.
                </h2>
              </div>
              <p className="font-mono text-xs text-offwhite-300 uppercase tracking-widest md:text-right max-w-xs">
                Dismantling silos between grassroots talent and tier-one industry backing.
              </p>
            </div>

            <InteractiveNetwork
              nodes={ABOUT_NODES}
              mode="proximity"
              className="h-[112px] lg:h-[126px]"
            />

            {/* 3 Concise Statements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
              <div className="p-6 bg-surface border border-surface-border editorial-box flex flex-col justify-between hover:border-cyan-electric/50 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-cyan-electric font-bold tracking-wider">
                      STATEMENT // 01
                    </span>
                    <span className="w-2 h-2 rounded-full bg-cyan-electric/80" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Sponsorship Without The Friction
                  </h3>
                  <p className="text-offwhite-300 text-xs sm:text-sm leading-relaxed">
                    We connect hackathon organizers directly with verified corporate DevRel budgets, cloud infrastructure credits, and enterprise API access—eliminating weeks of cold emails.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-surface-border/60 font-mono text-[10px] text-cyan-neon uppercase tracking-wider">
                  DIRECT DEVREL BRIDGES
                </div>
              </div>

              <div className="p-6 bg-surface border border-surface-border editorial-box flex flex-col justify-between hover:border-cyan-electric/50 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-cyan-electric font-bold tracking-wider">
                      STATEMENT // 02
                    </span>
                    <span className="w-2 h-2 rounded-full bg-cyan-neon/80" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Ecosystem Over Isolation
                  </h3>
                  <p className="text-offwhite-300 text-xs sm:text-sm leading-relaxed">
                    We unite collegiate technical societies, student clubs, and independent builder rings into an active collaborative network with shared mentors, speakers, and hack tracks.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-surface-border/60 font-mono text-[10px] text-cyan-neon uppercase tracking-wider">
                  COLLEGIATE & BUILDER HUBS
                </div>
              </div>

              <div className="p-6 bg-surface border border-surface-border editorial-box flex flex-col justify-between hover:border-cyan-electric/50 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-cyan-electric font-bold tracking-wider">
                      STATEMENT // 03
                    </span>
                    <span className="w-2 h-2 rounded-full bg-white/60" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Zero Exploitation, True Impact
                  </h3>
                  <p className="text-offwhite-300 text-xs sm:text-sm leading-relaxed">
                    FLUXON operates independently to uplift technology talent. We do not sell courses, peddle fake certificates, or charge students to participate. Execution is everything.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-surface-border/60 font-mono text-[10px] text-cyan-neon uppercase tracking-wider">
                  AUTHENTIC ENGINEERING TALENT
                </div>
              </div>
            </div>

            {/* Action & Deep Dive Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-electric hover:text-white transition-colors group"
              >
                <span>Read Our Full Story & Core Values</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <div className="font-mono text-[11px] text-offwhite-300 flex items-center gap-3">
                <span>OPERATING GLOBALLY</span>
                <span className="text-surface-border">•</span>
                <span className="text-cyan-electric">ECOSYSTEM INDEPENDENT</span>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 3. WHAT WE DO PANEL */}
        {/* ==================================================================== */}
        <section
          id="what-we-do"
          className="w-full lg:w-screen lg:min-w-[100vw] lg:max-w-[100vw] lg:h-full shrink-0 flex flex-col justify-center snap-start-always px-4 sm:px-6 lg:px-12 xl:px-16 py-16 lg:py-4 relative border-t lg:border-t-0 lg:border-l border-surface-border"
        >
          <div className="max-w-7xl mx-auto w-full space-y-6 lg:space-y-8">
            {/* Panel Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-border pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric font-semibold block mb-2">
                  // 03. CAPABILITIES
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase leading-[1.1]">
                  WHAT WE DO
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-offwhite-300 max-w-md">
                Three core capability tracks equipping hackathon organizers, colleges, and developer collectives with operational backing.
              </p>
            </div>

            {/* 3 Compact Capability Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
              {/* Card 1 */}
              <TiltCard className="group p-6 bg-surface border border-surface-border editorial-box flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric font-semibold">
                      // 01
                    </span>
                    <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-white group-hover:text-cyan-electric group-hover:border-cyan-electric/40 transition-colors">
                      <Trophy className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-electric transition-colors">
                    Hackathon Support
                  </h3>
                  <p className="text-offwhite-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 group-hover:line-clamp-none">
                    End-to-end guidance from prize track architecture and sponsor decks to judging panels and builder mobilization.
                  </p>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-offwhite-300">
                    <span className="px-2 py-0.5 bg-surface-elevated border border-surface-border">
                      Track Advisory
                    </span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-surface-border">
                      Judging
                    </span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-surface-border">
                      Outreach
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-surface-border flex items-center justify-between">
                  <Link
                    href="/collaboration-details#01"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-offwhite-200 group-hover:text-cyan-electric transition-colors"
                  >
                    <span>View Specifications</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </TiltCard>

              {/* Card 2 */}
              <TiltCard className="group p-6 bg-surface border border-surface-border editorial-box flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric font-semibold">
                      // 02
                    </span>
                    <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-white group-hover:text-cyan-electric group-hover:border-cyan-electric/40 transition-colors">
                      <Coins className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-electric transition-colors">
                    Sponsorship & Partnerships
                  </h3>
                  <p className="text-offwhite-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 group-hover:line-clamp-none">
                    Direct bridge to tech corporations offering financial grants, GPU compute credits, and sandbox enterprise API access.
                  </p>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-offwhite-300">
                    <span className="px-2 py-0.5 bg-surface-elevated border border-surface-border">
                      DevRel Capital
                    </span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-surface-border">
                      Cloud Credits
                    </span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-surface-border">
                      API Access
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-surface-border flex items-center justify-between">
                  <Link
                    href="/collaboration-details#02"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-offwhite-200 group-hover:text-cyan-electric transition-colors"
                  >
                    <span>View Specifications</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </TiltCard>

              {/* Card 3 */}
              <TiltCard className="group p-6 bg-surface border border-surface-border editorial-box flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric font-semibold">
                      // 03
                    </span>
                    <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-white group-hover:text-cyan-electric group-hover:border-cyan-electric/40 transition-colors">
                      <Users2 className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-electric transition-colors">
                    Community Connections
                  </h3>
                  <p className="text-offwhite-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 group-hover:line-clamp-none">
                    Active federation uniting collegiate computing societies, student clubs, open-source hackers, and keynote speakers.
                  </p>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-offwhite-300">
                    <span className="px-2 py-0.5 bg-surface-elevated border border-surface-border">
                      Speakers
                    </span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-surface-border">
                      1-on-1 Mentors
                    </span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-surface-border">
                      Joint Hacks
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-surface-border flex items-center justify-between">
                  <Link
                    href="/collaboration-details#06"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-offwhite-200 group-hover:text-cyan-electric transition-colors"
                  >
                    <span>View Specifications</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </TiltCard>
            </div>

            {/* Bottom Action Strip */}
            <div className="p-4 sm:p-5 bg-surface-elevated border border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-cyan-electric animate-pulse shrink-0" />
                <span className="text-xs sm:text-sm text-offwhite-200">
                  Need custom sponsorship tiers, judge allocations, or collegiate promotion?
                </span>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Link
                  href="/collaboration-details"
                  className="font-mono text-xs uppercase tracking-wider text-cyan-electric hover:underline whitespace-nowrap"
                >
                  All 6 Tracks →
                </Link>
                <Button
                  href="/collaborate"
                  variant="primary"
                  size="sm"
                  showArrow
                  className="whitespace-nowrap w-full sm:w-auto"
                >
                  Submit Inquiry
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 4. ECOSYSTEM PANEL */}
        {/* ==================================================================== */}
        <section
          id="ecosystem"
          className="w-full lg:w-screen lg:min-w-[100vw] lg:max-w-[100vw] lg:h-full shrink-0 flex flex-col justify-center snap-start-always px-4 sm:px-6 lg:px-12 xl:px-16 py-16 lg:py-4 relative bg-surface/20 border-t lg:border-t-0 lg:border-l border-surface-border"
        >
          <div className="max-w-7xl mx-auto w-full space-y-6 lg:space-y-8">
            {/* Panel Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-border pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric font-semibold block mb-2">
                  // 04. NETWORK
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase leading-[1.1]">
                  WHO WE WORK WITH
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-offwhite-300 max-w-md">
                A clean, aligned ecosystem connecting grassroots student builders, collegiate institutions, and industry enterprises.
              </p>
            </div>

            <InteractiveNetwork
              nodes={ECOSYSTEM_NODES}
              activeNode={activeEcosystemNode}
              onActiveNodeChange={setActiveEcosystemNode}
              className="h-[112px] lg:h-[126px]"
            />

            {/* Clean 4-Quadrant Visual Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Entity 1 */}
              <div
                onPointerEnter={() => setActiveEcosystemNode("organizers")}
                onPointerLeave={() => setActiveEcosystemNode(null)}
                className={cn(
                  "p-6 bg-surface border transition-all duration-200 flex flex-col justify-between editorial-box",
                  activeEcosystemNode && activeEcosystemNode !== "organizers"
                    ? "border-surface-border opacity-50"
                    : activeEcosystemNode === "organizers"
                      ? "border-cyan-electric/70"
                      : "border-surface-border hover:border-cyan-electric/50"
                )}
              >
                <div>
                  <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-electric mb-4">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] text-cyan-electric tracking-wider uppercase block mb-1">
                    ENTITY // 01
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    Hackathon Organizers
                  </h3>
                  <p className="text-xs text-offwhite-300 leading-relaxed">
                    Student societies and independent teams seeking sponsor capital, technical judges, and builder registrations.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-surface-border/60 font-mono text-[10px] text-offwhite-300 uppercase">
                  Collegiate & Independent
                </div>
              </div>

              {/* Entity 2 */}
              <div
                onPointerEnter={() => setActiveEcosystemNode("colleges")}
                onPointerLeave={() => setActiveEcosystemNode(null)}
                className={cn(
                  "p-6 bg-surface border transition-all duration-200 flex flex-col justify-between editorial-box",
                  activeEcosystemNode && activeEcosystemNode !== "colleges"
                    ? "border-surface-border opacity-50"
                    : activeEcosystemNode === "colleges"
                      ? "border-cyan-electric/70"
                      : "border-surface-border hover:border-cyan-electric/50"
                )}
              >
                <div>
                  <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-neon mb-4">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] text-cyan-neon tracking-wider uppercase block mb-1">
                    ENTITY // 02
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    Colleges & Universities
                  </h3>
                  <p className="text-xs text-offwhite-300 leading-relaxed">
                    Computing departments, technical chapters, and innovation cells looking to elevate campus developer culture.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-surface-border/60 font-mono text-[10px] text-offwhite-300 uppercase">
                  Institutions & Societies
                </div>
              </div>

              {/* Entity 3 */}
              <div
                onPointerEnter={() => setActiveEcosystemNode("companies")}
                onPointerLeave={() => setActiveEcosystemNode(null)}
                className={cn(
                  "p-6 bg-surface border transition-all duration-200 flex flex-col justify-between editorial-box",
                  activeEcosystemNode && activeEcosystemNode !== "companies"
                    ? "border-surface-border opacity-50"
                    : activeEcosystemNode === "companies"
                      ? "border-cyan-electric/70"
                      : "border-surface-border hover:border-cyan-electric/50"
                )}
              >
                <div>
                  <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-electric mb-4">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] text-cyan-electric tracking-wider uppercase block mb-1">
                    ENTITY // 03
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    Technology Companies
                  </h3>
                  <p className="text-xs text-offwhite-300 leading-relaxed">
                    Developer platforms, cloud infrastructure providers, and startups eager to engage active engineering talent.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-surface-border/60 font-mono text-[10px] text-offwhite-300 uppercase">
                  Platforms & Enterprises
                </div>
              </div>

              {/* Entity 4 */}
              <div
                onPointerEnter={() => setActiveEcosystemNode("communities")}
                onPointerLeave={() => setActiveEcosystemNode(null)}
                className={cn(
                  "p-6 bg-surface border transition-all duration-200 flex flex-col justify-between editorial-box",
                  activeEcosystemNode && activeEcosystemNode !== "communities"
                    ? "border-surface-border opacity-50"
                    : activeEcosystemNode === "communities"
                      ? "border-cyan-electric/70"
                      : "border-surface-border hover:border-cyan-electric/50"
                )}
              >
                <div>
                  <div className="w-10 h-10 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-neon mb-4">
                    <Users2 className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] text-cyan-neon tracking-wider uppercase block mb-1">
                    ENTITY // 04
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    Student Communities
                  </h3>
                  <p className="text-xs text-offwhite-300 leading-relaxed">
                    Coding clubs, specialized AI labs, and open-source collectives looking for joint hackathons and mentor exchanges.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-surface-border/60 font-mono text-[10px] text-offwhite-300 uppercase">
                  Builder Guilds & Rings
                </div>
              </div>
            </div>

            {/* Bottom Status Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 font-mono text-xs">
              <div className="flex items-center gap-2.5 text-offwhite-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-electric opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-electric"></span>
                </span>
                <span>STATUS: ACCEPTING PARTNERS & SPONSOR INQUIRIES</span>
              </div>
              <Link
                href="/communities"
                className="text-cyan-electric hover:underline flex items-center gap-1.5"
              >
                <span>Explore Communities Directory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 5. CONNECT PANEL */}
        {/* ==================================================================== */}
        <section
          id="connect"
          className="w-full lg:w-screen lg:min-w-[100vw] lg:max-w-[100vw] lg:h-full shrink-0 flex flex-col justify-center snap-start-always px-4 sm:px-6 lg:px-12 xl:px-16 py-16 lg:py-4 relative border-t lg:border-t-0 lg:border-l border-surface-border"
        >
          <div className="max-w-6xl mx-auto w-full space-y-6 lg:space-y-8">
            {/* Header & Closing Headline */}
            <div className="space-y-3 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric font-semibold">
                  [ 05 // INITIATE ]
                </span>
                <Badge variant="cyan" showDot>
                  COLLABORATIONS OPEN
                </Badge>
              </div>

              <h2 className="kinetic-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight uppercase leading-[1.05]">
                <span className="kinetic-word">LET&apos;S</span>{" "}
                <span className="kinetic-word">BUILD</span>{" "}
                <span className="kinetic-word">SOMETHING</span>{" "}
                <span className="kinetic-word">TOGETHER.</span>
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-offwhite-300 max-w-2xl leading-relaxed">
                Have an event, partnership idea, or community initiative? Let&apos;s connect.
              </p>
            </div>

            {/* Action Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              {/* Primary Form CTA Box */}
              <div className="md:col-span-7 p-6 sm:p-7 bg-surface-elevated border border-surface-border flex flex-col justify-between editorial-box">
                <div className="space-y-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric font-bold">
                    // DEDICATED INQUIRY PORTAL
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Submit Collaboration Request
                  </h3>
                  <p className="text-xs sm:text-sm text-offwhite-300 leading-relaxed">
                    Fill out our structured inquiry form with your event details, expected builder audience, and requested support tracks. Our team reviews all submissions within 48 hours.
                  </p>
                </div>

                <div
                  className="magnetic-cta-wrap w-full pt-6 sm:w-auto"
                  onPointerMove={handleMagneticMove}
                  onPointerLeave={resetMagnetic}
                >
                  <Button
                    href="/collaborate"
                    variant="primary"
                    size="lg"
                    showArrow
                    className="magnetic-target w-full sm:w-auto"
                  >
                    Start Collaboration
                  </Button>
                </div>
              </div>

              {/* Direct Channels Box */}
              <div className="md:col-span-5 space-y-3 flex flex-col justify-between">
                {/* Email Direct */}
                <a
                  href={`mailto:${siteConfig.contact.partnershipsEmail}`}
                  className="p-4 sm:p-5 bg-surface border border-surface-border hover:border-cyan-electric/50 transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-electric group-hover:border-cyan-electric/50 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-offwhite-300 uppercase tracking-widest block">
                        Direct Email
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-cyan-electric transition-colors">
                        {siteConfig.contact.partnershipsEmail}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-offwhite-300 group-hover:text-cyan-electric transition-colors" />
                </a>

                {/* WhatsApp Direct */}
                <a
                  href={siteConfig.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 sm:p-5 bg-surface border border-surface-border hover:border-cyan-electric/50 transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 bg-surface-elevated border border-surface-border flex items-center justify-center text-cyan-neon group-hover:border-cyan-electric/50 transition-colors">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-offwhite-300 uppercase tracking-widest block">
                        Builder Community
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-cyan-neon transition-colors">
                        Join WhatsApp Hub
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-offwhite-300 group-hover:text-cyan-neon transition-colors" />
                </a>

                {/* Directory Link */}
                <Link
                  href="/connect"
                  className="p-3 bg-surface/50 border border-surface-border/60 hover:border-white/30 transition-colors flex items-center justify-between font-mono text-xs text-offwhite-300 hover:text-white"
                >
                  <span>View Full Team & Associations Directory</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Desktop Editorial Footer Strip (Integrated cleanly into panel 5) */}
            <div className="pt-4 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-offwhite-300">
              <div className="flex items-center gap-3">
                <span className="text-white font-bold">{siteConfig.name}</span>
                <span>// {siteConfig.tagline}</span>
              </div>

              {/* Social Channels */}
              <div className="flex items-center gap-2">
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 flex items-center justify-center bg-surface-elevated border border-surface-border text-offwhite-300 hover:text-cyan-electric hover:border-cyan-electric/40 transition-colors"
                  aria-label="FLUXON LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 flex items-center justify-center bg-surface-elevated border border-surface-border text-offwhite-300 hover:text-cyan-electric hover:border-cyan-electric/40 transition-colors"
                  aria-label="FLUXON Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href={siteConfig.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 flex items-center justify-center bg-surface-elevated border border-surface-border text-offwhite-300 hover:text-cyan-electric hover:border-cyan-electric/40 transition-colors"
                  aria-label="FLUXON X/Twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 flex items-center justify-center bg-surface-elevated border border-surface-border text-offwhite-300 hover:text-cyan-electric hover:border-cyan-electric/40 transition-colors"
                  aria-label="FLUXON GitHub"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              </div>

              <div>
                © 2026 {siteConfig.name} COLLECTIVE. ALL RIGHTS RESERVED.
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ==================================================================== */}
      {/* DESKTOP HORIZONTAL NAVIGATION CONTROLS & PROGRESS HUD */}
      {/* ==================================================================== */}
      <div className="hidden lg:block fixed bottom-6 inset-x-0 z-30 pointer-events-none">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between p-3.5 bg-canvas/85 backdrop-blur-xl border border-surface-border/80 shadow-2xl pointer-events-auto">
            {/* Left: Progress Counter & Chapter Label */}
            <div className="flex items-center gap-4">
              <div className="font-mono text-xs flex items-center gap-1.5">
                <span className="text-cyan-electric font-black text-sm">
                  0{activeIndex + 1}
                </span>
                <span className="text-offwhite-300/40">/</span>
                <span className="text-offwhite-300 text-xs">05</span>
              </div>
              <div className="h-4 w-px bg-surface-border" />
              <div className="font-mono text-[11px] uppercase tracking-wider text-offwhite-200">
                // {STORY_PANELS[activeIndex]?.label}
              </div>
            </div>

            {/* Center: 5 Interactive Dots / Track Segments */}
            <div className="flex items-center gap-2">
              {STORY_PANELS.map((panel, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={panel.id}
                    onClick={() => scrollToIndex(idx)}
                    className={cn(
                      "group flex items-center gap-2 px-3 py-1.5 transition-all duration-200 border cursor-pointer",
                      isActive
                        ? "bg-cyan-electric/15 border-cyan-electric text-cyan-electric shadow-[0_0_12px_rgba(0,242,254,0.3)]"
                        : "bg-surface-elevated/60 border-surface-border text-offwhite-300 hover:border-white/30 hover:text-white"
                    )}
                    aria-label={`Jump to ${panel.label}`}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full transition-all",
                        isActive
                          ? "bg-cyan-electric"
                          : "bg-offwhite-300/60 group-hover:bg-white"
                      )}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-widest hidden xl:inline">
                      {panel.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Next / Prev Controls & Keyboard Hints */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] text-offwhite-300/70 uppercase tracking-widest hidden xl:inline">
                [ ← / → KEYS ]
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => scrollToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  className="p-2 bg-surface-elevated border border-surface-border text-offwhite-200 hover:text-cyan-electric hover:border-cyan-electric/50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                  aria-label="Previous Section"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToIndex(activeIndex + 1)}
                  disabled={activeIndex === STORY_PANELS.length - 1}
                  className="p-2 bg-surface-elevated border border-surface-border text-offwhite-200 hover:text-cyan-electric hover:border-cyan-electric/50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                  aria-label="Next Section"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HorizontalExperience;
