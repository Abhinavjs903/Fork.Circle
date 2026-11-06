"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, MessageSquare, Linkedin, Instagram, Twitter, Github } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Footer() {
  const currentYear = 2026;
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer
      className={cn(
        "border-t border-surface-border bg-canvas relative overflow-hidden",
        isHome ? "block lg:hidden" : "block"
      )}
    >
      {/* Top subtle line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-electric/30 to-transparent" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-surface-border">
          {/* Brand Info & Tagline */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-surface-elevated border border-surface-border flex items-center justify-center">
                <span className="font-mono font-black text-base text-cyan-electric">
                  F
                </span>
              </div>
              <div>
                <span className="font-mono font-bold tracking-widest text-xl text-white block">
                  {siteConfig.name}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-offwhite-300">
                  {siteConfig.tagline}
                </span>
              </div>
            </div>

            <p className="text-offwhite-300 text-sm leading-relaxed max-w-md">
              An independent technology community bridging the gap between student
              developers, hackathon organizers, colleges, startups and corporate sponsors.
              Built for genuine collaboration, not superficial vanity metrics.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-electric opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-electric"></span>
              </span>
              <span className="font-mono text-xs text-offwhite-200 uppercase tracking-widest">
                Network Status: Open for Collaborations
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <div className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
              // Navigation
            </div>
            <ul className="space-y-2.5 font-mono text-xs uppercase tracking-wider">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-offwhite-300 hover:text-cyan-electric transition-colors flex items-center gap-2 group"
                  >
                    <span className="text-dim group-hover:text-cyan-electric transition-colors">
                      →
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collaboration Tracks & Direct Reach */}
          <div className="lg:col-span-4 space-y-4">
            <div className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
              // Direct Inquiries
            </div>
            <p className="text-xs text-offwhite-300 leading-relaxed font-mono">
              Are you planning a hackathon, looking for tech sponsors, or building a developer club?
            </p>

            <div className="space-y-2 font-mono text-xs">
              <a
                href={`mailto:${siteConfig.contact.partnershipsEmail}`}
                className="flex items-center gap-2 text-offwhite-200 hover:text-cyan-electric transition-colors p-2.5 bg-surface-elevated border border-surface-border hover:border-cyan-electric/40"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-electric shrink-0" />
                <span className="truncate">{siteConfig.contact.partnershipsEmail}</span>
                <ArrowUpRight className="w-3 h-3 ml-auto text-offwhite-300 shrink-0" />
              </a>

              <a
                href={siteConfig.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-offwhite-200 hover:text-cyan-electric transition-colors p-2.5 bg-surface-elevated border border-surface-border hover:border-cyan-electric/40"
              >
                <MessageSquare className="w-3.5 h-3.5 text-cyan-neon shrink-0" />
                <span className="truncate">Join WhatsApp Community</span>
                <ArrowUpRight className="w-3 h-3 ml-auto text-offwhite-300 shrink-0" />
              </a>
            </div>

            {/* Social channels */}
            <div className="pt-2">
              <div className="font-mono text-[10px] uppercase tracking-widest text-offwhite-300 mb-3">
                Social Channels
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center bg-surface-elevated border border-surface-border text-offwhite-300 hover:text-cyan-electric hover:border-cyan-electric/50 transition-colors"
                  aria-label="FLUXON LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center bg-surface-elevated border border-surface-border text-offwhite-300 hover:text-cyan-electric hover:border-cyan-electric/50 transition-colors"
                  aria-label="FLUXON Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center bg-surface-elevated border border-surface-border text-offwhite-300 hover:text-cyan-electric hover:border-cyan-electric/50 transition-colors"
                  aria-label="FLUXON X/Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center bg-surface-elevated border border-surface-border text-offwhite-300 hover:text-cyan-electric hover:border-cyan-electric/50 transition-colors"
                  aria-label="FLUXON GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Tagline */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-offwhite-300">
          <div>
            © {currentYear} {siteConfig.name} COLLECTIVE. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <span>{siteConfig.tagline}</span>
            <span className="text-surface-border">•</span>
            <Link
              href="/collaborate"
              className="text-offwhite-300 hover:text-cyan-electric transition-colors"
            >
              INQUIRE COLLABORATION
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
