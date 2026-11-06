"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Terminal, Users, Network, Sparkles, Zap } from "lucide-react";

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();

  const nodes = [
    { label: "DEV_NODES", icon: Terminal, top: "18%", left: "14%", delay: 0 },
    { label: "HACKATHONS", icon: Zap, top: "20%", right: "12%", delay: 0.15 },
    { label: "SPONSORS", icon: Sparkles, bottom: "26%", left: "16%", delay: 0.3 },
    { label: "CAMPUS_HUBS", icon: Users, bottom: "22%", right: "14%", delay: 0.45 },
    { label: "CORE_FLUX", icon: Cpu, top: "50%", left: "50%", delay: 0.1, isCenter: true },
  ];

  return (
    <div className="relative w-full aspect-[16/11] sm:aspect-[16/10] max-h-[360px] sm:max-h-[420px] lg:max-h-[440px] xl:max-h-[480px] bg-surface border border-surface-border overflow-hidden select-none editorial-box">
      {/* Background Matrix Grid */}
      <div className="absolute inset-0 editorial-grid-fine opacity-40 pointer-events-none" />

      {/* Ambient Radial Cyan Core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[340px] h-[280px] sm:h-[340px] bg-cyan-electric/15 rounded-full blur-[90px] pointer-events-none" />

      {/* SVG Connecting Vector Traces */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          x1="20%"
          y1="25%"
          x2="50%"
          y2="50%"
          stroke="rgba(0, 242, 254, 0.25)"
          strokeDasharray="4 4"
        />
        <line
          x1="80%"
          y1="28%"
          x2="50%"
          y2="50%"
          stroke="rgba(0, 242, 254, 0.25)"
          strokeDasharray="4 4"
        />
        <line
          x1="22%"
          y1="72%"
          x2="50%"
          y2="50%"
          stroke="rgba(0, 242, 254, 0.25)"
          strokeDasharray="4 4"
        />
        <line
          x1="78%"
          y1="75%"
          x2="50%"
          y2="50%"
          stroke="rgba(0, 242, 254, 0.25)"
          strokeDasharray="4 4"
        />
        <circle
          cx="50%"
          cy="50%"
          r="70"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="1"
          fill="none"
        />
        <circle
          cx="50%"
          cy="50%"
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
              <Icon className="w-3.5 h-3.5 text-cyan-electric shrink-0" />
              <span className="font-mono text-[9px] sm:text-[10px] tracking-wider uppercase whitespace-nowrap">
                {node.label}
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
