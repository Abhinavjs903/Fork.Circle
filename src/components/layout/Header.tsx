"use client";

import { useEffect, useRef, useState } from "react";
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
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navigationAwake, setNavigationAwake] = useState(true);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const wakeNavigation = () => {
      setNavigationAwake(true);
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
      navigationTimer.current = setTimeout(() => {
        setNavigationAwake(false);
      }, 2400);
    };

    const handlePanelChange = (event: Event) => {
      const detail = (event as CustomEvent<{ index?: number }>).detail;
      if (typeof detail?.index === "number") setActivePanelIndex(detail.index);
      wakeNavigation();
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (event.clientX <= 210) wakeNavigation();
    };
    const handleFocus = (event: FocusEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest(".fx-navigation-rail")
      ) {
        wakeNavigation();
      }
    };

    window.addEventListener("fluxon-panel-change", handlePanelChange);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", wakeNavigation, true);
    window.addEventListener("wheel", wakeNavigation, { passive: true });
    document.addEventListener("focusin", handleFocus);
    navigationTimer.current = setTimeout(() => setNavigationAwake(false), 2400);
    return () => {
      window.removeEventListener("fluxon-panel-change", handlePanelChange);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", wakeNavigation, true);
      window.removeEventListener("wheel", wakeNavigation);
      document.removeEventListener("focusin", handleFocus);
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navigateToPanel = (index: number, id: string) => {
    if (!isHome) return;
    window.dispatchEvent(new CustomEvent("fluxon-nav", { detail: { index, id } }));
    window.history.replaceState(null, "", `#${id}`);
    setActivePanelIndex(index);
    setMobileMenuOpen(false);
  };

  if (isHome) {
    return (
      <header className="fx-home-chrome">
        <nav
          className={`fx-navigation-rail${navigationAwake ? " is-awake" : ""}`}
          aria-label="Page sections"
        >
          <button
            type="button"
            className="fx-navigation-rail__brand"
            onClick={() => navigateToPanel(0, "home")}
            aria-label="FLUXON home"
          >
            F
          </button>
          <div className="fx-navigation-rail__items">
            {STORY_NAV.map((item, index) => {
              const isActive = activePanelIndex === index;
              return (
                <button
                  type="button"
                  key={item.id}
                  className={`fx-navigation-rail__item${isActive ? " is-active" : ""}`}
                  onClick={() => navigateToPanel(index, item.id)}
                  aria-label={`${item.num} ${item.label}`}
                  aria-current={isActive ? "location" : undefined}
                >
                  <span>{item.num}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <span className="fx-navigation-rail__caption" aria-hidden="true">
            BUILD / CONNECT / COLLABORATE
          </span>
        </nav>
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
          <Link href={item.href} key={item.href}>
            {item.label}
          </Link>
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
            <Link href={item.href} key={item.href}>
              {item.label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
          <Link href={siteConfig.cta.href}>
            {siteConfig.cta.label}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
