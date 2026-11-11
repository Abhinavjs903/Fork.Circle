import React from "react";
import { cn } from "@/lib/utils";

interface BackgroundGridProps {
  className?: string;
  showGlow?: boolean;
}

/**
 * Editorial architectural grid overlay.
 * Oversized saturated blue/cyan glows have been removed in favor of the
 * cinematic FLUXON Signal Room visual identity.
 */
export function BackgroundGrid({
  className,
}: BackgroundGridProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none overflow-hidden select-none -z-10",
        className
      )}
      aria-hidden="true"
    >
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 editorial-grid opacity-15" />

      {/* Subtle border framing lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute inset-y-0 left-8 md:left-16 w-px bg-white/[0.015]" />
      <div className="absolute inset-y-0 right-8 md:right-16 w-px bg-white/[0.015]" />
    </div>
  );
}

export default BackgroundGrid;
