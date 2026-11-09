"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import ThemeToggle from "@/components/shared/ThemeToggle";

const STORY_NAV = [
  { label: "Home", id: "home", num: "01" },
  { label: "Partner", id: "partner", num: "02" },
  { label: "Communities", id: "communities", num: "03" },
  { label: "About", id: "about", num: "04" },
  { label: "Team", id: "team", num: "05" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => setMobileMenuOpen(false), [pathname]);

  const navigateToPanel = (index: number, id: string) => {
    if (!isHome) return;
    window.dispatchEvent(new CustomEvent("fluxon-nav", { detail: { index, id } }));
    window.history.replaceState(null, "", `#${id}`);
    setMobileMenuOpen(false);
  };

  if (isHome) {
    return (
      <header className="fx-home-chrome">
        <div className="fx-top-actions">
          <button
            type="button"
            className="fx-top-cta magnetic-target"
            onClick={() => navigateToPanel(1, "partner")}
          >
            <span>{siteConfig.cta.label}</span>
            <ArrowUpRight aria-hidden="true" />
          </button>
          <ThemeToggle />
        </div>
      </header>
    );
  }

  return (
    <header className="fx-secondary-header">
      <Link href="/" className="fx-secondary-header__brand" aria-label="FLUXON home">
        <span>F</span>
        <strong>{siteConfig.name}</strong>
      </Link>
      <nav className="fx-secondary-header__nav" aria-label="Main navigation">
        {siteConfig.navigation.map((item) => (
          <Link href={item.href} key={item.href}>{item.label}</Link>
        ))}
      </nav>
      <div className="fx-secondary-header__actions">
        <Link className="fx-top-cta" href={siteConfig.cta.href}>
          <span>{siteConfig.cta.label}</span>
          <ArrowUpRight aria-hidden="true" />
        </Link>
        <ThemeToggle />
        <button
          type="button"
          className="fx-secondary-header__menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {mobileMenuOpen && (
        <nav className="fx-secondary-header__mobile" aria-label="Mobile navigation">
          {siteConfig.navigation.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}<ArrowUpRight aria-hidden="true" /></Link>
          ))}
          <Link href={siteConfig.cta.href}>{siteConfig.cta.label}<ArrowUpRight aria-hidden="true" /></Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
