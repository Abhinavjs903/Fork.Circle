import React from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "cyan-ghost";
  size?: "sm" | "md" | "lg" | "xl";
  showArrow?: boolean;
  isLoading?: boolean;
  external?: boolean;
}

export function Button({
  children,
  className,
  href,
  variant = "primary",
  size = "md",
  showArrow = false,
  isLoading = false,
  external = false,
  disabled,
  ...props
}: ButtonProps) {
  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs font-mono tracking-wider",
    md: "px-5 py-2.5 text-xs sm:text-sm font-mono tracking-wider uppercase",
    lg: "px-7 py-3.5 text-sm font-mono tracking-wider uppercase",
    xl: "px-8 py-4 text-base font-mono tracking-widest uppercase",
  };

  const variantStyles = {
    primary:
      "bg-white text-canvas hover:bg-cyan-electric hover:text-canvas border border-white hover:border-cyan-electric shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,242,254,0.4)] active:scale-[0.98]",
    secondary:
      "bg-surface-elevated text-offwhite-100 border border-surface-border hover:border-cyan-electric/60 hover:text-cyan-electric active:scale-[0.98]",
    outline:
      "bg-transparent text-offwhite-100 border border-white/20 hover:border-cyan-electric hover:text-cyan-electric active:scale-[0.98]",
    ghost:
      "bg-transparent text-offwhite-200 hover:text-white hover:bg-white/5 active:scale-[0.98]",
    "cyan-ghost":
      "bg-cyan-electric/10 text-cyan-electric border border-cyan-electric/30 hover:bg-cyan-electric/20 active:scale-[0.98]",
  };

  const baseStyles = cn(
    "relative inline-flex items-center justify-center gap-2.5 transition-all duration-200 select-none group font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  const content = (
    <>
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : null}
      <span>{children}</span>
      {showArrow && !isLoading && (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseStyles}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={baseStyles}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={baseStyles}
      disabled={disabled || isLoading}
      {...props}
    >
      {content}
    </button>
  );
}

export default Button;
