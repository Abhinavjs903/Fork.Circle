"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300 border-b",
        isScrolled
          ? "bg-canvas/90 backdrop-blur-md border-surface-border py-3 shadow-lg shadow-black/40"
          : "bg-canvas/60 backdrop-blur-sm border-white/5 py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 select-none"
            aria-label="FLUXON Home"
          >
            <div className="w-8 h-8 rounded-none bg-surface-elevated border border-surface-border flex items-center justify-center group-hover:border-cyan-electric/80 transition-colors">
              <span className="font-mono font-black text-sm text-cyan-electric">
                F
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-bold tracking-widest text-lg text-white group-hover:text-cyan-electric transition-colors">
                {siteConfig.name}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-offwhite-300">
                Builder Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {siteConfig.navigation.map((item) => {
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
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href={siteConfig.cta.href}
              className="relative inline-flex items-center gap-2 px-5 py-2.5 bg-white text-canvas hover:bg-cyan-electric hover:text-canvas border border-white hover:border-cyan-electric font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-200 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,242,254,0.4)] group"
            >
              <span>{siteConfig.cta.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-offwhite-200 hover:text-white bg-surface-elevated border border-surface-border rounded-none focus:outline-none focus:ring-1 focus:ring-cyan-electric"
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
        <div className="lg:hidden border-b border-surface-border bg-canvas/98 backdrop-blur-xl px-4 pt-4 pb-8 transition-all">
          <div className="flex flex-col space-y-1">
            <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-cyan-electric border-b border-surface-border/50 mb-2">
              // Navigation Index
            </div>
            {siteConfig.navigation.map((item, index) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(item.href + "/");

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between px-3 py-3 font-mono text-sm tracking-wider uppercase transition-colors border-l-2",
                    isActive
                      ? "text-cyan-electric bg-surface border-cyan-electric"
                      : "text-offwhite-200 hover:text-white hover:bg-surface border-transparent"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-dim">0{index + 1}</span>
                    <span>{item.label}</span>
                  </div>
                  {isActive && (
                    <span className="text-xs text-cyan-electric font-mono tracking-widest">
                      ACTIVE
                    </span>
                  )}
                </Link>
              );
            })}

            <div className="pt-6 mt-4 border-t border-surface-border space-y-3">
              <Link
                href={siteConfig.cta.href}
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
