import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "cyan" | "muted" | "outline" | "ghost";
  showDot?: boolean;
}

export function Badge({
  children,
  className,
  variant = "cyan",
  showDot = false,
  ...props
}: BadgeProps) {
  const variantStyles = {
    cyan: "bg-cyan-electric/10 text-cyan-electric border border-cyan-electric/30 shadow-[0_0_12px_rgba(0,242,254,0.15)]",
    muted: "bg-surface-elevated text-offwhite-200 border border-surface-border",
    outline: "bg-transparent text-offwhite-200 border border-white/15",
    ghost: "bg-white/5 text-offwhite-300 border border-transparent",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 font-mono text-xs uppercase tracking-wider transition-colors",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {showDot && (
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-electric animate-pulse" />
      )}
      {children}
    </span>
  );
}

export default Badge;
