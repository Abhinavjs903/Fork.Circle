"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { usePathname } from "next/navigation";

export type ActivePageKey = "home" | "partner" | "communities" | "about" | "team";

export interface SignalPageData {
  key: ActivePageKey;
  channel: string;
  badge: string;
  title: string;
  tagline: string;
  detail: string;
  frequency: string;
  status: string;
}

export const SIGNAL_PAGES: Record<ActivePageKey, SignalPageData> = {
  home: {
    key: "home",
    channel: "CH-01",
    badge: "FEED // PRIMARY",
    title: "FLUXON",
    tagline: "BUILD. CONNECT. COLLABORATE.",
    detail: "HACKATHONS · SPONSORSHIPS · COMMUNITIES",
    frequency: "142.85 MHz",
    status: "SIGNAL LOCK",
  },
  partner: {
    key: "partner",
    channel: "CH-02",
    badge: "FEED // PARTNERSHIP",
    title: "SPONSORSHIPS / PARTNERSHIPS",
    tagline: "SPONSORSHIPS / PARTNERSHIPS.",
    detail: "MONETARY · GOODIES · CREDITS · PRIZES",
    frequency: "156.40 MHz",
    status: "OPEN PIPELINE",
  },
  communities: {
    key: "communities",
    channel: "CH-03",
    badge: "FEED // ECOSYSTEM",
    title: "BUILD TOGETHER",
    tagline: "BUILD TOGETHER.",
    detail: "STUDENT BUILDERS · HACKATHONS · CLUBS",
    frequency: "168.12 MHz",
    status: "NODES SYNCED",
  },
  about: {
    key: "about",
    channel: "CH-04",
    badge: "FEED // MANIFESTO",
    title: "CONNECT. ENABLE. GROW.",
    tagline: "CONNECT. ENABLE. GROW.",
    detail: "SHARED VALUE · INDUSTRY COLLABORATION",
    frequency: "174.90 MHz",
    status: "CARRIER STABLE",
  },
  team: {
    key: "team",
    channel: "CH-05",
    badge: "FEED // NETWORK",
    title: "PEOPLE MAKE THE NETWORK",
    tagline: "PEOPLE MAKE THE NETWORK.",
    detail: "CONTACT · SOCIAL · GLOBAL COMMUNITY",
    frequency: "189.25 MHz",
    status: "CHANNELS LIVE",
  },
};

const PANEL_INDEX_MAP: ActivePageKey[] = [
  "home",
  "partner",
  "communities",
  "about",
  "team",
];

function getPageFromPathname(pathname: string): ActivePageKey {
  if (pathname === "/collaborate" || pathname === "/collaboration-details") {
    return "partner";
  }
  if (pathname === "/communities") {
    return "communities";
  }
  if (pathname === "/about") {
    return "about";
  }
  if (pathname === "/connect") {
    return "team";
  }
  return "home";
}

interface TVConfig {
  id: string;
  name: string;
  model: string;
  mountType: "hanging" | "shelf" | "desk" | "rack" | "console";
  depth: number; // For parallax multiplier (foreground: >1, background: <0.5)
  styleClass: string;
  rotX: number;
  rotY: number;
  rotZ: number;
  glitchMode: "flicker" | "roll" | "static-burst" | "buffer-pulse" | "phosphor-bloom" | "carrier-drift";
  controlsLayout: "vertical-right" | "horizontal-bottom" | "compact-left" | "rack-ears";
  showAntenna?: boolean;
  powerLedColor?: "amber" | "cyan" | "tungsten";
}

const TV_LIST: TVConfig[] = [
  {
    id: "tv-1",
    name: "Ceiling Studio Monitor",
    model: "FLUXON TR-84 BROADCAST",
    mountType: "hanging",
    depth: 0.75,
    styleClass: "fx-tv--ceiling-left",
    rotX: 6,
    rotY: 10,
    rotZ: -2,
    glitchMode: "flicker",
    controlsLayout: "vertical-right",
    powerLedColor: "amber",
  },
  {
    id: "tv-2",
    name: "Ceiling Security Monitor",
    model: "CCTV-90 FIELD SPEC",
    mountType: "hanging",
    depth: 0.62,
    styleClass: "fx-tv--ceiling-right",
    rotX: 8,
    rotY: -12,
    rotZ: 2.5,
    glitchMode: "roll",
    controlsLayout: "vertical-right",
    powerLedColor: "amber",
  },
  {
    id: "tv-3",
    name: "Cantilevered Shelf Unit",
    model: "TRINITRON KX-14",
    mountType: "shelf",
    depth: 0.95,
    styleClass: "fx-tv--shelf-left",
    rotX: 2,
    rotY: 14,
    rotZ: -2.5,
    glitchMode: "static-burst",
    controlsLayout: "horizontal-bottom",
    powerLedColor: "tungsten",
  },
  {
    id: "tv-4",
    name: "Master Desk Console",
    model: "MASTER PVM-20M4U",
    mountType: "desk",
    depth: 1.35,
    styleClass: "fx-tv--desk-right",
    rotX: -3,
    rotY: -9,
    rotZ: 1.2,
    glitchMode: "buffer-pulse",
    controlsLayout: "vertical-right",
    powerLedColor: "cyan",
  },
  {
    id: "tv-5",
    name: "Low Console Cabinet",
    model: "CONSOLE CT-2600",
    mountType: "console",
    depth: 1.2,
    styleClass: "fx-tv--console-left",
    rotX: -4,
    rotY: 11,
    rotZ: -1.5,
    glitchMode: "phosphor-bloom",
    controlsLayout: "horizontal-bottom",
    powerLedColor: "amber",
  },
  {
    id: "tv-6",
    name: "Rack-Mount Sub-Monitor",
    model: "RACK R-902 DUAL",
    mountType: "rack",
    depth: 0.32,
    styleClass: "fx-tv--rack-center",
    rotX: 1,
    rotY: -5,
    rotZ: 0.5,
    glitchMode: "carrier-drift",
    controlsLayout: "rack-ears",
    powerLedColor: "amber",
  },
  {
    id: "tv-7",
    name: "High Corner Suspension",
    model: "AUX MON-10",
    mountType: "hanging",
    depth: 0.45,
    styleClass: "fx-tv--ceiling-far-right",
    rotX: 11,
    rotY: -16,
    rotZ: 3.5,
    glitchMode: "roll",
    controlsLayout: "vertical-right",
    powerLedColor: "tungsten",
  },
  {
    id: "tv-8",
    name: "Background Utility Shelf",
    model: "COMPACT TC-120",
    mountType: "shelf",
    depth: 0.28,
    styleClass: "fx-tv--shelf-high-left",
    rotX: 4,
    rotY: 16,
    rotZ: -1,
    glitchMode: "flicker",
    controlsLayout: "compact-left",
    showAntenna: true,
    powerLedColor: "amber",
  },
];

export default function CrtSignalRoom() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const initialPage = useMemo(() => getPageFromPathname(pathname), [pathname]);
  const [activePage, setActivePage] = useState<ActivePageKey>(initialPage);

  // Synchronize state with pathname when navigating between routes
  useEffect(() => {
    if (pathname !== "/") {
      setActivePage(getPageFromPathname(pathname));
      return;
    }

    // On "/", check window hash if present, or listen for panel changes
    const hash = window.location.hash.replace("#", "");
    if (hash === "partner") setActivePage("partner");
    else if (hash === "communities") setActivePage("communities");
    else if (hash === "about") setActivePage("about");
    else if (hash === "team") setActivePage("team");
    else setActivePage("home");

    const handlePanelChange = (event: Event) => {
      const detail = (event as CustomEvent<{ index?: number; id?: string }>).detail;
      if (
        typeof detail?.index === "number" &&
        detail.index >= 0 &&
        detail.index < PANEL_INDEX_MAP.length
      ) {
        setActivePage(PANEL_INDEX_MAP[detail.index]);
      } else if (detail?.id && detail.id in SIGNAL_PAGES) {
        setActivePage(detail.id as ActivePageKey);
      }
    };

    window.addEventListener("fluxon-panel-change", handlePanelChange);
    return () => window.removeEventListener("fluxon-panel-change", handlePanelChange);
  }, [pathname]);

  const effectivePage = pathname !== "/" ? initialPage : activePage;
  const pageData = useMemo(() => SIGNAL_PAGES[effectivePage] ?? SIGNAL_PAGES.home, [effectivePage]);

  // High-performance direct RAF mouse parallax (Zero React re-renders on mouse pointer movement)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let isIdle = true;

    // Cache elements with room depth
    const elements = container.querySelectorAll<HTMLElement>("[data-room-depth]");

    const tick = () => {
      // Smooth linear interpolation (lerp) for weighty, subtle, cinematic parallax
      const lerpFactor = 0.07;
      currentX += (targetX - currentX) * lerpFactor;
      currentY += (targetY - currentY) * lerpFactor;

      const delta = Math.abs(targetX - currentX) + Math.abs(targetY - currentY);

      elements.forEach((el) => {
        const depth = parseFloat(el.dataset.roomDepth || "1");
        const px = (currentX * depth).toFixed(2);
        const py = (currentY * depth).toFixed(2);
        el.style.setProperty("--parallax-x", `${px}px`);
        el.style.setProperty("--parallax-y", `${py}px`);
      });

      if (delta > 0.015) {
        rafId = requestAnimationFrame(tick);
      } else {
        isIdle = true;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      // Normal range: -14px to +14px horizontally, -10px to +10px vertically
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = normX * -15;
      targetY = normY * -10;

      if (isIdle) {
        isIdle = false;
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      const isHidden = document.visibilityState === "hidden";
      container.dataset.paused = isHidden ? "true" : "false";
      if (isHidden && rafId) {
        cancelAnimationFrame(rafId);
        isIdle = true;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fx-signal-room"
      aria-hidden="true"
      data-paused="false"
      data-active-feed={pageData.key}
    >
      {/* 1. Cinematic Room Backdrop with Charcoal / Near-Black & Tungsten/Amber Lighting */}
      <div className="fx-signal-room__lighting">
        {/* Charcoal & Near-black base atmosphere */}
        <div className="fx-signal-room__base" />

        {/* Warm amber / tungsten spotlight cones */}
        <div className="fx-signal-room__amber-glow fx-signal-room__amber-glow--top-left" />
        <div className="fx-signal-room__amber-glow fx-signal-room__amber-glow--desk-right" />
        <div className="fx-signal-room__amber-glow fx-signal-room__amber-glow--ceiling-center" />

        {/* Room architecture: ceiling conduit pipe */}
        <div className="fx-signal-room__conduit" data-room-depth="0.3" />
      </div>

      {/* 2. Room Physical Mounting: Hanging Cables, Shelves & Desk Structures */}
      <div className="fx-signal-room__structures">
        {/* Ceiling Hanging Mounts & Dropping Cables for TV-1 */}
        <div className="fx-cable-drop fx-cable-drop--tv1" data-room-depth="0.75">
          <div className="fx-cable-flange" />
          <svg className="fx-cable-lines" viewBox="0 0 100 280" preserveAspectRatio="none">
            <path d="M42,0 C42,90 38,180 34,280" className="fx-cable-path" />
            <path d="M58,0 C58,90 62,180 66,280" className="fx-cable-path" />
          </svg>
        </div>

        {/* Ceiling Suspension Cables for TV-2 */}
        <div className="fx-cable-drop fx-cable-drop--tv2" data-room-depth="0.62">
          <div className="fx-cable-flange" />
          <svg className="fx-cable-lines" viewBox="0 0 80 200" preserveAspectRatio="none">
            <path d="M40,0 C38,70 45,140 40,200" className="fx-cable-path" />
          </svg>
        </div>

        {/* Ceiling Conduit & Cable for TV-7 */}
        <div className="fx-cable-drop fx-cable-drop--tv7" data-room-depth="0.45">
          <div className="fx-cable-flange" />
          <svg className="fx-cable-lines" viewBox="0 0 60 160" preserveAspectRatio="none">
            <path d="M30,0 C32,50 28,110 30,160" className="fx-cable-path" />
          </svg>
        </div>

        {/* Cantilevered Industrial Steel Shelf under TV-3 */}
        <div className="fx-room-shelf fx-room-shelf--left" data-room-depth="0.95">
          <div className="fx-shelf-plate" />
          <div className="fx-shelf-bracket" />
          <div className="fx-shelf-cable" />
        </div>

        {/* Upper Wall Shelf under TV-8 */}
        <div className="fx-room-shelf fx-room-shelf--high-left" data-room-depth="0.28">
          <div className="fx-shelf-plate" />
          <div className="fx-shelf-bracket" />
        </div>

        {/* Heavy Industrial Workbench / Console Surface under TV-4 */}
        <div className="fx-room-desk fx-room-desk--right" data-room-depth="1.35">
          <div className="fx-desk-surface" />
          <div className="fx-desk-edge-trim" />
          <div className="fx-desk-cable-bundle" />
        </div>

        {/* Floor dolly / console riser under TV-5 */}
        <div className="fx-room-riser fx-room-riser--bottom-left" data-room-depth="1.2">
          <div className="fx-riser-base" />
        </div>
      </div>

      {/* 3. The Television Array: 8 Realistic Vintage CRT TVs */}
      <div className="fx-signal-room__screens">
        {TV_LIST.map((tv) => (
          <div
            key={tv.id}
            id={tv.id}
            className={`fx-crt-tv ${tv.styleClass}`}
            data-room-depth={tv.depth}
            data-mount={tv.mountType}
            data-glitch={tv.glitchMode}
            style={
              {
                "--tv-rot-x": `${tv.rotX}deg`,
                "--tv-rot-y": `${tv.rotY}deg`,
                "--tv-rot-z": `${tv.rotZ}deg`,
              } as React.CSSProperties
            }
          >
            {/* Top antenna on portable unit */}
            {tv.showAntenna && (
              <div className="fx-crt-tv__antenna">
                <span className="fx-antenna-rod fx-antenna-rod--left" />
                <span className="fx-antenna-rod fx-antenna-rod--right" />
                <span className="fx-antenna-base" />
              </div>
            )}

            {/* Ceiling mounting bracket yolk (for hanging units) */}
            {tv.mountType === "hanging" && (
              <div className="fx-crt-tv__mount-yolk">
                <span className="fx-mount-pin" />
                <span className="fx-mount-bar" />
              </div>
            )}

            {/* Thick vintage plastic casing */}
            <div className="fx-crt-tv__casing">
              {/* Molded top handle or vent slits */}
              <div className="fx-crt-tv__casing-vents-top" />

              {/* Main recessed screen bezel frame */}
              <div className="fx-crt-tv__bezel">
                {/* Distinct curved convex CRT glass screen */}
                <div className="fx-crt-tv__screen-tube">
                  {/* Deep phosphor well */}
                  <div className="fx-crt-tv__phosphor-screen">
                    {/* Shadow mask raster grid */}
                    <div className="fx-crt-tv__raster-mask" />

                    {/* Scanlines layer */}
                    <div className="fx-crt-tv__scanlines" />

                    {/* Subtle analog interference & distortion sweep */}
                    <div className="fx-crt-tv__glitch-layer" />

                    {/* Dynamic Screen Content: Displays Active Page */}
                    <div className="fx-crt-tv__display">
                      <div className="fx-crt-tv__header">
                        <span className="fx-crt-tv__badge">{pageData.badge}</span>
                        <span className="fx-crt-tv__freq">{pageData.frequency}</span>
                      </div>

                      <div className="fx-crt-tv__body">
                        <h2 className="fx-crt-tv__title">{pageData.title}</h2>
                        <p className="fx-crt-tv__tagline">{pageData.tagline}</p>
                        <p className="fx-crt-tv__detail">{pageData.detail}</p>
                      </div>

                      <div className="fx-crt-tv__footer">
                        <span className="fx-crt-tv__status-tag">
                          <i className="fx-status-beacon" />
                          <span>{pageData.status}</span>
                        </span>
                        <span className="fx-crt-tv__channel">{pageData.channel}</span>
                      </div>
                    </div>

                    {/* Realistic curved glass reflections & highlights */}
                    <div className="fx-crt-tv__glass-curvature" />
                    <div className="fx-crt-tv__glass-sheen" />
                    <div className="fx-crt-tv__glass-glare" />
                  </div>
                </div>

                {/* Corner mounting screw bosses */}
                <span className="fx-bezel-screw fx-bezel-screw--tl" />
                <span className="fx-bezel-screw fx-bezel-screw--tr" />
                <span className="fx-bezel-screw fx-bezel-screw--bl" />
                <span className="fx-bezel-screw fx-bezel-screw--br" />
              </div>

              {/* Hardware Controls Panel: Knobs, buttons, vents, pilot LED */}
              <div className={`fx-crt-tv__controls fx-crt-tv__controls--${tv.controlsLayout}`}>
                {/* Power Pilot LED */}
                <div className={`fx-pilot-lamp fx-pilot-lamp--${tv.powerLedColor || "amber"}`}>
                  <span className="fx-pilot-lamp__core" />
                  <span className="fx-pilot-lamp__glow" />
                </div>

                {/* Primary rotary tuning dial */}
                <div className="fx-rotary-knob fx-rotary-knob--large">
                  <div className="fx-rotary-knob__face">
                    <span className="fx-rotary-knob__notch" />
                  </div>
                </div>

                {/* Secondary rotary volume/contrast dial */}
                <div className="fx-rotary-knob fx-rotary-knob--small">
                  <div className="fx-rotary-knob__face">
                    <span className="fx-rotary-knob__notch" />
                  </div>
                </div>

                {/* Push-button banks */}
                <div className="fx-button-bank">
                  <span className="fx-hw-btn" />
                  <span className="fx-hw-btn" />
                  <span className="fx-hw-btn" />
                </div>

                {/* Speaker grille louvers */}
                <div className="fx-speaker-grille">
                  <span /><span /><span /><span />
                </div>

                {/* Model badge stamp */}
                <div className="fx-model-stamp">
                  <span>{tv.model}</span>
                </div>
              </div>
            </div>

            {/* Rear chassis depth extrusion shadow */}
            <div className="fx-crt-tv__rear-casing" />
          </div>
        ))}
      </div>

      {/* 4. Room Vignette & Ambient Darkness Overlay (Keeps foreground text readable) */}
      <div className="fx-signal-room__vignette" />
    </div>
  );
}
