"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Terminal, Users, Network, Sparkles, Zap } from "lucide-react";

const PARTICLES = [
  { id: "p1", x: 150, y: 145 },
  { id: "p2", x: 305, y: 270 },
  { id: "p3", x: 845, y: 148 },
  { id: "p4", x: 710, y: 267 },
  { id: "p5", x: 195, y: 475 },
  { id: "p6", x: 800, y: 478 },
  { id: "p7", x: 500, y: 115 },
  { id: "p8", x: 500, y: 525 },
  { id: "p9", x: 360, y: 450 },
  { id: "p10", x: 650, y: 455 },
];
const PARTICLES_BY_ID = new Map(
  PARTICLES.map((particle) => [particle.id, particle])
);

const CONNECTIONS: Array<
  readonly ["core" | (typeof PARTICLES)[number]["id"], (typeof PARTICLES)[number]["id"]]
> = [
  ["core", "p1"],
  ["core", "p2"],
  ["core", "p3"],
  ["core", "p4"],
  ["core", "p5"],
  ["core", "p6"],
  ["core", "p7"],
  ["core", "p8"],
  ["p1", "p2"],
  ["p3", "p4"],
  ["p5", "p9"],
  ["p6", "p10"],
  ["p7", "p2"],
  ["p7", "p4"],
  ["p8", "p9"],
  ["p8", "p10"],
] as const;

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();
  const visualRef = useRef<HTMLDivElement>(null);
  const particleRefs = useRef(new Map<string, SVGCircleElement>());
  const connectionRefs = useRef(new Map<string, SVGLineElement>());

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || shouldReduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const pointerX = event.clientX - bounds.left;
    const pointerY = event.clientY - bounds.top;
    event.currentTarget.style.setProperty(
      "--pointer-x",
      `${(pointerX / bounds.width) * 100}%`
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      `${(pointerY / bounds.height) * 100}%`
    );
    event.currentTarget.style.setProperty(
      "--pointer-shift-x",
      `${(((event.clientX - bounds.left) / bounds.width) - 0.5) * 8}px`
    );
    event.currentTarget.style.setProperty(
      "--pointer-shift-y",
      `${(((event.clientY - bounds.top) / bounds.height) - 0.5) * 8}px`
    );

    const offsets = new Map<string, { x: number; y: number }>([
      ["core", { x: 0, y: 0 }],
    ]);

    PARTICLES.forEach((particle) => {
      const particleX = (particle.x / 1000) * bounds.width;
      const particleY = (particle.y / 650) * bounds.height;
      const dx = particleX - pointerX;
      const dy = particleY - pointerY;
      const distance = Math.hypot(dx, dy);
      const influence = Math.max(0, 1 - distance / 175);
      const movement = influence * 15;
      const offsetX =
        distance > 0
          ? ((dx / distance) * movement * 1000) / bounds.width
          : 0;
      const offsetY =
        distance > 0
          ? ((dy / distance) * movement * 650) / bounds.height
          : 0;
      offsets.set(particle.id, { x: offsetX, y: offsetY });

      const element = particleRefs.current.get(particle.id);
      element?.setAttribute("cx", `${particle.x + offsetX}`);
      element?.setAttribute("cy", `${particle.y + offsetY}`);
      element?.setAttribute("r", influence > 0.3 ? "5" : "3");
    });

    CONNECTIONS.forEach(([from, to]) => {
      const start = from === "core" ? { x: 500, y: 325 } : PARTICLES_BY_ID.get(from)!;
      const end = PARTICLES_BY_ID.get(to)!;
      const startOffset = offsets.get(from) ?? { x: 0, y: 0 };
      const endOffset = offsets.get(to) ?? { x: 0, y: 0 };
      const startX = start.x + startOffset.x;
      const startY = start.y + startOffset.y;
      const endX = end.x + endOffset.x;
      const endY = end.y + endOffset.y;
      const lineStartX = (startX / 1000) * bounds.width;
      const lineStartY = (startY / 650) * bounds.height;
      const lineEndX = (endX / 1000) * bounds.width;
      const lineEndY = (endY / 650) * bounds.height;
      const lineDX = lineEndX - lineStartX;
      const lineDY = lineEndY - lineStartY;
      const lineLengthSquared = lineDX * lineDX + lineDY * lineDY;
      const projection = lineLengthSquared
        ? Math.max(
            0,
            Math.min(
              1,
              ((pointerX - lineStartX) * lineDX +
                (pointerY - lineStartY) * lineDY) /
                lineLengthSquared
            )
          )
        : 0;
      const distanceToLine = Math.hypot(
        pointerX - (lineStartX + projection * lineDX),
        pointerY - (lineStartY + projection * lineDY)
      );
      const line = connectionRefs.current.get(`${from}-${to}`);
      line?.setAttribute("x1", `${startX}`);
      line?.setAttribute("y1", `${startY}`);
      line?.setAttribute("x2", `${endX}`);
      line?.setAttribute("y2", `${endY}`);
      line?.style.setProperty(
        "opacity",
        `${distanceToLine < 150 ? 0.85 : 0.2}`
      );
    });

  };

  const resetPointer = () => {
    const visual = visualRef.current;
    if (!visual) return;
    visual.style.setProperty("--pointer-x", "50%");
    visual.style.setProperty("--pointer-y", "50%");
    visual.style.setProperty("--pointer-shift-x", "0px");
    visual.style.setProperty("--pointer-shift-y", "0px");

    PARTICLES.forEach((particle) => {
      const element = particleRefs.current.get(particle.id);
      element?.setAttribute("cx", `${particle.x}`);
      element?.setAttribute("cy", `${particle.y}`);
      element?.setAttribute("r", "3");
    });
    CONNECTIONS.forEach(([from, to]) => {
      const line = connectionRefs.current.get(`${from}-${to}`);
      line?.style.removeProperty("opacity");
    });
  };

  const nodes = [
    { label: "DEV_NODES", icon: Terminal, top: "18%", left: "14%", delay: 0 },
    { label: "HACKATHONS", icon: Zap, top: "20%", right: "12%", delay: 0.15 },
    { label: "SPONSORS", icon: Sparkles, bottom: "26%", left: "16%", delay: 0.3 },
    { label: "CAMPUS_HUBS", icon: Users, bottom: "22%", right: "14%", delay: 0.45 },
    { label: "CORE_FLUX", icon: Cpu, top: "50%", left: "50%", delay: 0.1, isCenter: true },
  ];

  return (
    <div
      ref={visualRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="hero-visual relative w-full aspect-[16/11] sm:aspect-[16/10] max-h-[360px] sm:max-h-[420px] lg:max-h-[440px] xl:max-h-[480px] bg-surface border border-surface-border overflow-hidden select-none editorial-box"
    >
      {/* Background Matrix Grid */}
      <div className="absolute inset-0 editorial-grid-fine opacity-40 pointer-events-none" />

      <div className="hero-pointer-glow absolute inset-0 pointer-events-none" />

      {/* Ambient Radial Cyan Core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[340px] h-[280px] sm:h-[340px] bg-cyan-electric/15 rounded-full blur-[90px] pointer-events-none" />

      {/* SVG Connecting Vector Traces */}
      <svg
        className="hero-network absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1000 650"
        preserveAspectRatio="none"
      >
        {CONNECTIONS.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            ref={(element) => {
              if (element) connectionRefs.current.set(`${from}-${to}`, element);
              else connectionRefs.current.delete(`${from}-${to}`);
            }}
            x1={from === "core" ? 500 : PARTICLES_BY_ID.get(from)?.x}
            y1={from === "core" ? 325 : PARTICLES_BY_ID.get(from)?.y}
            x2={PARTICLES_BY_ID.get(to)?.x}
            y2={PARTICLES_BY_ID.get(to)?.y}
            className="hero-connection"
          />
        ))}
        {PARTICLES.map((particle) => (
          <circle
            key={particle.id}
            ref={(element) => {
              if (element) particleRefs.current.set(particle.id, element);
              else particleRefs.current.delete(particle.id);
            }}
            cx={particle.x}
            cy={particle.y}
            r="3"
            className="hero-particle"
          />
        ))}
        <circle
          cx="500"
          cy="325"
          r="70"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="1"
          fill="none"
        />
        <circle
          cx="500"
          cy="325"
          r="125"
          stroke="rgba(0, 242, 254, 0.12)"
          strokeWidth="1"
          strokeDasharray="6 6"
          fill="none"
        />
      </svg>

      {/* Technical Editorial HUD Badges */}
      <div className="absolute top-3.5 left-4 sm:left-5 flex items-center gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-offwhite-300">
        <span className="w-1.5 h-1.5 bg-cyan-electric rounded-full animate-ping" />
        <span>ECOSYSTEM_TOPOLOGY // V2.6</span>
      </div>

      <div className="absolute top-3.5 right-4 sm:right-5 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-offwhite-300 hidden xs:block">
        STATUS: <span className="text-cyan-electric">SYNCHRONIZED</span>
      </div>

      {/* Center Main Node */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.04, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-20 h-20 sm:w-22 sm:h-22 lg:w-24 lg:h-24 bg-canvas border-2 border-cyan-electric shadow-[0_0_30px_rgba(0,242,254,0.35)] flex flex-col items-center justify-center p-2.5 sm:p-3 text-center"
        >
          <Network className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-electric mb-1" />
          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-white tracking-widest">
            FLUXON
          </span>
          <span className="font-mono text-[7px] sm:text-[8px] text-cyan-neon tracking-tighter uppercase">
            HUB
          </span>
        </motion.div>
      </div>

      {/* Floating Node Chips */}
      {nodes
        .filter((n) => !n.isCenter)
        .map((node) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.label}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: node.delay + 0.2, duration: 0.5 }}
              style={{
                top: node.top,
                bottom: node.bottom,
                left: node.left,
                right: node.right,
              }}
              className="absolute z-10 hidden sm:flex items-center gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-surface-elevated/90 border border-surface-border text-offwhite-200 backdrop-blur-md shadow-lg hover:border-cyan-electric/60 hover:text-white transition-all cursor-default"
            >
              <span className="hero-node-parallax flex items-center gap-2">
                <Icon className="w-3.5 h-3.5 text-cyan-electric shrink-0" />
                <span className="font-mono text-[9px] sm:text-[10px] tracking-wider uppercase whitespace-nowrap">
                  {node.label}
                </span>
              </span>
            </motion.div>
          );
        })}

      {/* Bottom Editorial Metrics Strip */}
      <div className="absolute bottom-0 inset-x-0 bg-canvas/85 border-t border-surface-border px-4 sm:px-5 py-2 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-offwhite-300">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-white">NODES:</span>
          <span className="text-cyan-electric">SPONSORS</span>
          <span className="text-offwhite-300/40">/</span>
          <span className="text-cyan-electric">HACKATHONS</span>
          <span className="text-offwhite-300/40">/</span>
          <span className="text-cyan-electric">COLLECTIVES</span>
        </div>
        <div className="text-cyan-neon hidden sm:block">
          LIVE_SIGNAL
        </div>
      </div>
    </div>
  );
}

export default HeroVisual;
