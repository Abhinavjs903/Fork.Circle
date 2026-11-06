"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const STORY_NAV = [
  { label: "Home", id: "home", num: "01" },
  { label: "About", id: "about", num: "02" },
  { label: "What We Do", id: "what-we-do", num: "03" },
  { label: "Ecosystem", id: "ecosystem", num: "04" },
  { label: "Connect", id: "connect", num: "05" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Listen for panel change events on the homepage
  useEffect(() => {
    const handlePanelChange = (e: CustomEvent<{ index: number; id: string }>) => {
      if (typeof e.detail?.index === "number") {
        setActivePanelIndex(e.detail.index);
      }
    };

    window.addEventListener("fluxon-panel-change" as any, handlePanelChange);
    return () =>
      window.removeEventListener("fluxon-panel-change" as any, handlePanelChange);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navigateToPanel = (index: number, id: string) => {
    if (isHome) {
      window.dispatchEvent(
        new CustomEvent("fluxon-nav", { detail: { index, id } })
      );
      window.history.replaceState(null, "", `#${id}`);
      setActivePanelIndex(index);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full h-16 transition-all duration-300 border-b flex items-center",
        isScrolled || isHome
          ? "bg-canvas/90 backdrop-blur-md border-surface-border shadow-lg shadow-black/40"
          : "bg-canvas/60 backdrop-blur-sm border-white/5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href={isHome ? "#home" : "/"}
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                navigateToPanel(0, "home");
              }
            }}
            className="group flex items-center gap-3 select-none"
            aria-label="FLUXON Home"
          >
            <div className="w-8 h-8 rounded-none bg-surface-elevated border border-surface-border flex items-center justify-center group-hover:border-cyan-electric/80 transition-colors">
              <span className="font-mono font-black text-sm text-cyan-electric">
                F
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-bold tracking-widest text-lg text-white group-hover:text-cyan-electric transition-colors leading-none">
                {siteConfig.name}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-offwhite-300 mt-1">
                Builder Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {isHome ? (
              // On homepage: 5 horizontal story chapters
              STORY_NAV.map((item, index) => {
                const isActive = activePanelIndex === index;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateToPanel(index, item.id)}
                    className={cn(
                      "relative px-3 py-1.5 text-xs font-mono uppercase tracking-widest transition-all duration-200 cursor-pointer flex items-center gap-1.5",
                      isActive
                        ? "text-cyan-electric font-semibold"
                        : "text-offwhite-300 hover:text-white"
                    )}
                  >
                    <span className="text-[10px] opacity-60">{item.num}</span>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-cyan-electric shadow-[0_0_8px_rgba(0,242,254,0.8)]" />
                    )}
                  </button>
                );
              })
            ) : (
              // On secondary pages: Standard site navigation
              siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(item.href + "/");

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest transition-all duration-200",
                      isActive
                        ? "text-cyan-electric font-semibold"
                        : "text-offwhite-300 hover:text-white"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-cyan-electric shadow-[0_0_8px_rgba(0,242,254,0.8)]" />
                    )}
                  </Link>
                );
              })
            )}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href={siteConfig.cta.href}
              className="relative inline-flex items-center gap-2 px-4 py-2 bg-white text-canvas hover:bg-cyan-electric hover:text-canvas border border-white hover:border-cyan-electric font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-200 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,242,254,0.4)] group"
            >
              <span>{siteConfig.cta.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-offwhite-200 hover:text-white bg-surface-elevated border border-surface-border rounded-none focus:outline-none focus:ring-1 focus:ring-cyan-electric cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-cyan-electric" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-16 inset-x-0 bottom-0 z-50 border-b border-surface-border bg-canvas/98 backdrop-blur-xl px-4 pt-4 pb-8 overflow-y-auto transition-all">
          <div className="flex flex-col space-y-1">
            <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-cyan-electric border-b border-surface-border/50 mb-2">
              // Section Chapters
            </div>

            {STORY_NAV.map((item, index) => {
              const isActive = isHome && activePanelIndex === index;

              if (isHome) {
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateToPanel(index, item.id)}
                    className={cn(
                      "flex items-center justify-between px-3 py-3 font-mono text-sm tracking-wider uppercase transition-colors border-l-2 text-left w-full cursor-pointer",
                      isActive
                        ? "text-cyan-electric bg-surface border-cyan-electric"
                        : "text-offwhite-200 hover:text-white hover:bg-surface border-transparent"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-dim">{item.num}</span>
                      <span>{item.label}</span>
                    </div>
                    {isActive && (
                      <span className="text-xs text-cyan-electric font-mono tracking-widest">
                        ACTIVE
                      </span>
                    )}
                  </button>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-3 font-mono text-sm tracking-wider uppercase transition-colors border-l-2 border-transparent text-offwhite-200 hover:text-white hover:bg-surface"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-dim">{item.num}</span>
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}

            {/* Extended Archive Links on Mobile */}
            <div className="pt-4 border-t border-surface-border/60 mt-2 space-y-1">
              <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-offwhite-300">
                // Extended Archive
              </div>
              <Link
                href="/collaboration-details"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 font-mono text-xs text-offwhite-300 hover:text-cyan-electric"
              >
                <span>Collaboration Tracks (6)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/communities"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 font-mono text-xs text-offwhite-300 hover:text-cyan-electric"
              >
                <span>Communities & Hubs</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 font-mono text-xs text-offwhite-300 hover:text-cyan-electric"
              >
                <span>About Manifesto</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/connect"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 font-mono text-xs text-offwhite-300 hover:text-cyan-electric"
              >
                <span>Contact Directory</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Bottom CTA & Email */}
            <div className="pt-6 mt-4 border-t border-surface-border space-y-3">
              <Link
                href={siteConfig.cta.href}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-cyan-electric text-canvas font-mono text-xs uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(0,242,254,0.3)]"
              >
                <span>{siteConfig.cta.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="flex items-center justify-between pt-2 px-2 text-[11px] font-mono text-offwhite-300">
                <span>{siteConfig.contact.officialEmail}</span>
                <span className="text-cyan-electric">ECOSYSTEM ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
