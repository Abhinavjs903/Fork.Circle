"use client";

import { useEffect, useRef, useState } from "react";

const SCREENS = [
  { id: "home", index: 0, className: "fx-crt-screen--home", label: "01 / HOME", title: "FLUXON", detail: "BUILD. CONNECT. COLLABORATE.", state: "SIGNAL ONLINE", mode: "stable", depth: 0.42 },
  { id: "partner", index: 1, className: "fx-crt-screen--partner", label: "02 / PARTNER", title: "SPONSORSHIPS & PARTNERSHIPS", detail: "FUNDING · GOODIES · CREDITS", state: "OPEN CHANNEL", mode: "buffer", depth: 0.9 },
  { id: "communities", index: 2, className: "fx-crt-screen--communities", label: "03 / COMMUNITIES", title: "BUILD TOGETHER", detail: "STUDENT BUILDERS · HACKATHONS", state: "5 NODES ONLINE", mode: "stable", depth: 0.62 },
  { id: "about", index: 3, className: "fx-crt-screen--about", label: "04 / ABOUT", title: "CONNECT. ENABLE. GROW.", detail: "A SHARED TECHNOLOGY ECOSYSTEM", state: "SIGNAL ACQUIRED", mode: "static", depth: 1.1 },
  { id: "team", index: 4, className: "fx-crt-screen--team", label: "05 / TEAM & LINKS", title: "PEOPLE MAKE THE NETWORK", detail: "CONTACT · SOCIAL · COMMUNITY", state: "OPEN CHANNEL", mode: "buffer", depth: 0.78 },
] as const;

const PAGE_CONTENT = [
  { label: "01 / HOME", title: "FLUXON", detail: "BUILD · CONNECT · COLLABORATE", state: "SIGNAL ONLINE" },
  { label: "02 / PARTNER", title: "SPONSORSHIPS & PARTNERSHIPS", detail: "FUNDING · GOODIES · CREDITS · PRIZES", state: "OPEN CHANNEL" },
  { label: "03 / COMMUNITIES", title: "STUDENT DEVELOPER COMMUNITIES", detail: "HACKATHONS · CAMPUS · OPEN SOURCE", state: "5 NODES ONLINE" },
  { label: "04 / ABOUT", title: "CONNECT · ENABLE · GROW", detail: "A SHARED TECHNOLOGY ECOSYSTEM", state: "SIGNAL ACQUIRED" },
  { label: "05 / TEAM & LINKS", title: "PEOPLE MAKE THE NETWORK", detail: "CONTACT · SOCIAL · COMMUNITY", state: "OPEN CHANNEL" },
] as const;

export default function CrtSignalField() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);
  const page = PAGE_CONTENT[activePage] ?? PAGE_CONTENT[0];

  useEffect(() => {
    const handlePanelChange = (event: Event) => {
      const detail = (event as CustomEvent<{ index?: number }>).detail;
      if (typeof detail?.index === "number" && detail.index >= 0 && detail.index < PAGE_CONTENT.length) {
        setActivePage(detail.index);
      }
    };
    window.addEventListener("fluxon-panel-change", handlePanelChange);
    return () => window.removeEventListener("fluxon-panel-change", handlePanelChange);
  }, []);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

    // Keep the CRT field idle until the intro exits; this avoids animating hidden screens during startup.\n    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const screens = field.querySelectorAll<HTMLElement>(".fx-crt-screen");

    const updatePointer = () => {
      frame = 0;
      screens.forEach((screen) => {
        const depth = Number(screen.dataset.depth ?? 1);
        screen.style.setProperty("--screen-pointer-x", `${pointerX * depth}px`);
        screen.style.setProperty("--screen-pointer-y", `${pointerY * depth}px`);
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion || frame) return;
      // Doubled from 18px to 36px for a stronger horizontal cursor parallax.
pointerX = (event.clientX / window.innerWidth - 0.5) * -36;
      // Doubled from 13px to 26px for a stronger vertical cursor parallax.
pointerY = (event.clientY / window.innerHeight - 0.5) * -26;
      frame = window.requestAnimationFrame(updatePointer);
    };

    const handleVisibility = () => {
      field.dataset.paused = String(document.visibilityState === "hidden");
    };

    field.dataset.paused = String(document.visibilityState === "hidden");
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={fieldRef} className="fx-crt-field" aria-hidden="true" data-paused="false">
      {SCREENS.map((screen) => (
        <div
          key={screen.id}
          className={`fx-crt-screen ${screen.className}`}
          data-panels={screen.id}
          data-mode={screen.mode}
          data-depth={screen.depth}
        >
          <span className="fx-crt-screen__casing" aria-hidden="true" />
          <span className="fx-crt-screen__glass" aria-hidden="true">
            <span className="fx-crt-screen__content">
              <span className="fx-crt-screen__label">{page.label}</span>
              <strong>{page.title}</strong>
              <span className="fx-crt-screen__detail">{page.detail}</span>
              <span className="fx-crt-screen__status"><i />{page.state}</span>
              <span className="fx-crt-screen__progress"><i /></span>
            </span>
            <span className="fx-crt-screen__reflection" />
            <span className="fx-crt-screen__scanlines" />
            <span className="fx-crt-screen__interference" />
          </span>
          <span className="fx-crt-screen__controls" aria-hidden="true"><i /><i /><b /></span>
        </div>
      ))}
      <div className="fx-crt-field__shade" />
    </div>
  );
}
