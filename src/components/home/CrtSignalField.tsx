"use client";

import { useEffect, useRef } from "react";

const SCREENS = [
  { id: "home", index: 0, className: "fx-crt-screen--home", label: "01 / HOME", title: "FLUXON", detail: "BUILD. CONNECT. COLLABORATE.", state: "SIGNAL ONLINE", mode: "stable", depth: 0.42 },
  { id: "partner", index: 1, className: "fx-crt-screen--partner", label: "02 / PARTNER", title: "SPONSORSHIPS & PARTNERSHIPS", detail: "FUNDING · GOODIES · CREDITS", state: "OPEN CHANNEL", mode: "buffer", depth: 0.9 },
  { id: "communities", index: 2, className: "fx-crt-screen--communities", label: "03 / COMMUNITIES", title: "BUILD TOGETHER", detail: "STUDENT BUILDERS · HACKATHONS", state: "5 NODES ONLINE", mode: "stable", depth: 0.62 },
  { id: "about", index: 3, className: "fx-crt-screen--about", label: "04 / ABOUT", title: "CONNECT. ENABLE. GROW.", detail: "A SHARED TECHNOLOGY ECOSYSTEM", state: "SIGNAL ACQUIRED", mode: "static", depth: 1.1 },
  { id: "team", index: 4, className: "fx-crt-screen--team", label: "05 / TEAM & LINKS", title: "PEOPLE MAKE THE NETWORK", detail: "CONTACT · SOCIAL · COMMUNITY", state: "OPEN CHANNEL", mode: "buffer", depth: 0.78 },
] as const;

export default function CrtSignalField() {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      pointerX = (event.clientX / window.innerWidth - 0.5) * -18;
      pointerY = (event.clientY / window.innerHeight - 0.5) * -13;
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

  const navigate = (index: number, id: string) => {
    window.dispatchEvent(new CustomEvent("fluxon-nav", { detail: { index, id } }));
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav ref={fieldRef} className="fx-crt-field" aria-label="Explore FLUXON sections" data-paused="false">
      {SCREENS.map((screen) => (
        <button
          key={screen.id}
          type="button"
          className={`fx-crt-screen ${screen.className}`}
          data-panels={screen.id}
          data-mode={screen.mode}
          data-depth={screen.depth}
          onClick={() => navigate(screen.index, screen.id)}
          aria-label={`Go to ${screen.id} section`}
          title={`Explore ${screen.id}`}
        >
          <span className="fx-crt-screen__casing" aria-hidden="true" />
          <span className="fx-crt-screen__glass" aria-hidden="true">
            <span className="fx-crt-screen__content">
              <span className="fx-crt-screen__label">{screen.label}</span>
              <strong>{screen.title}</strong>
              <span className="fx-crt-screen__detail">{screen.detail}</span>
              <span className="fx-crt-screen__status"><i />{screen.state}</span>
              <span className="fx-crt-screen__progress"><i /></span>
            </span>
            <span className="fx-crt-screen__reflection" />
            <span className="fx-crt-screen__scanlines" />
            <span className="fx-crt-screen__interference" />
          </span>
          <span className="fx-crt-screen__controls" aria-hidden="true"><i /><i /><b /></span>
        </button>
      ))}
      <div className="fx-crt-field__shade" aria-hidden="true" />
    </nav>
  );
}
