import React from "react";
import { cn } from "@/lib/utils";

interface BackgroundGridProps {
  className?: string;
  showGlow?: boolean;
}

export function BackgroundGrid({
  className,
  showGlow = true,
}: BackgroundGridProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none overflow-hidden select-none -z-10",
        className
      )}
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 editorial-grid opacity-30" />

      {/* Radial Cyan Glows */}
      {showGlow && (
        <>
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-cyan-electric/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-cyan-neon/5 rounded-full blur-[160px] pointer-events-none" />
        </>
      )}

      {/* Border Lines overlay */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-y-0 left-8 md:left-16 w-px bg-white/[0.02]" />
      <div className="absolute inset-y-0 right-8 md:right-16 w-px bg-white/[0.02]" />
    </div>
  );
}

export default BackgroundGrid;
