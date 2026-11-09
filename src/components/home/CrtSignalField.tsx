"use client";

import { useEffect, useRef } from "react";

const SCREENS = [
  {
    className: "fx-crt-screen--home",
    panels: "home",
    label: "FLUXON / HOME",
    title: "BUILDERS, MEET OPPORTUNITY.",
    detail: "SPONSORSHIPS · COMMUNITIES · INDUSTRY",
    preview: ["SPONSORSHIP", "COMMUNITY", "INDUSTRY"],
    state: "SIGNAL ACQUIRED",
    mode: "stable",
    depth: 0.55,
  },
  {
    className: "fx-crt-screen--money",
    panels: "home partner",
    label: "PARTNER WITH FLUXON / 02",
    title: "MONETARY SPONSORSHIP",
    detail: "EVENT FUNDING / PRIZE POOLS",
    preview: ["EVENT FUNDING", "PRIZE POOLS"],
    state: "LIVE",
    mode: "stable",
    depth: 0.95,
  },
  {
    className: "fx-crt-screen--goods",
    panels: "partner",
    label: "SUPPORT / 02",
    title: "GOODIES & MERCHANDISE",
    detail: "SWAG KITS / BUILDER CULTURE",
    preview: ["SWAG KITS", "BUILDER CULTURE"],
    state: "SEARCHING",
    mode: "buffer",
    depth: 1.1,
  },
  {
    className: "fx-crt-screen--credits",
    panels: "home partner",
    label: "SUPPORT / 03",
    title: "TECHNOLOGY CREDITS",
    detail: "CLOUD / HOSTING / DEVELOPER TOOLS",
    preview: ["CLOUD TOOLS", "API CREDITS"],
    state: "SIGNAL FRAGMENT",
    mode: "static",
    depth: 0.62,
  },
  {
    className: "fx-crt-screen--communities",
    panels: "communities",
    label: "FLUXON / NETWORK",
    title: "COMMUNITIES IN MOTION",
    detail: "BUILD TOGETHER · GROW TOGETHER",
    preview: ["STUDENT BUILDERS", "OPEN SOURCE", "HACKATHONS"],
    state: "5 NODES ONLINE",
    mode: "stable",
    depth: 0.4,
  },
  {
    className: "fx-crt-screen--about",
    panels: "about",
    label: "FLUXON / PRINCIPLES",
    title: "BUILD. CONNECT. COLLABORATE.",
    detail: "A SHARED SPACE FOR COLLABORATION",
    preview: ["CONNECT", "ENABLE", "GROW"],
    state: "SIGNAL ACQUIRED",
    mode: "buffer",
    depth: 0.85,
  },
  {
    className: "fx-crt-screen--team",
    panels: "team",
    label: "FLUXON / TEAM & LINKS",
    title: "PEOPLE MAKE THE NETWORK.",
    detail: "PARTNERSHIPS@FLUXON.COMMUNITY",
    preview: ["PARTNERSHIPS", "SOCIAL LINKS"],
    state: "OPEN CHANNEL",
    mode: "stable",
    depth: 1.2,
  },
] as const;

export default function CrtSignalField() {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const screens = field.querySelectorAll<HTMLElement>(".fx-crt-screen");

    const updatePointer = () => {
      frame = 0;
      screens.forEach((screen) => {
        const depth = Number(screen.dataset.depth ?? 1);
        screen.style.setProperty(
          "--screen-pointer-x",
          `${pointerX * depth}px`
        );
        screen.style.setProperty(
          "--screen-pointer-y",
          `${pointerY * depth}px`
        );
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion || frame) return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * -12;
      pointerY = (event.clientY / window.innerHeight - 0.5) * -9;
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
    <div
      ref={fieldRef}
      className="fx-crt-field"
      aria-hidden="true"
      data-paused="false"
    >
      {SCREENS.map((screen) => (
        <div
          key={screen.className}
          className={`fx-crt-screen ${screen.className}`}
          data-panels={screen.panels}
          data-mode={screen.mode}
          data-depth={screen.depth}
        >
          <div className="fx-crt-screen__glass">
            <div className="fx-crt-screen__content">
              <span className="fx-crt-screen__label">{screen.label}</span>
              <strong>{screen.title}</strong>
              <span className="fx-crt-screen__detail">{screen.detail}</span>
              <span className="fx-crt-screen__preview">
                {screen.preview.map((item) => (
                  <i key={item}>{item}</i>
                ))}
              </span>
              <span className="fx-crt-screen__status">
                <i /> {screen.state}
              </span>
              {screen.className === "fx-crt-screen--communities" && (
                <span className="fx-crt-screen__nodes">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </div>
            <span className="fx-crt-screen__reflection" />
            <span className="fx-crt-screen__scanlines" />
            <span className="fx-crt-screen__interference" />
          </div>
          <span className="fx-crt-screen__casing" />
        </div>
      ))}
      <div className="fx-crt-field__shade" />
    </div>
  );
}
