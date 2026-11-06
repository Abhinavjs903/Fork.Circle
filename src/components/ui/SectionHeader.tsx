import React from "react";
import { cn } from "@/lib/utils";
import Badge from "./Badge";

interface SectionHeaderProps {
  index?: string;
  category?: string;
  title: string | React.ReactNode;
  description?: string | React.ReactNode;
  align?: "left" | "center" | "split";
  className?: string;
  badge?: string;
}

export function SectionHeader({
  index,
  category,
  title,
  description,
  align = "left",
  className,
  badge,
}: SectionHeaderProps) {
  if (align === "split") {
    return (
      <div
        className={cn(
          "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-8 border-b border-surface-border",
          className
        )}
      >
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            {index && (
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
                // {index}
              </span>
            )}
            {category && (
              <span className="font-mono text-xs uppercase tracking-widest text-offwhite-300">
                {category}
              </span>
            )}
            {badge && <Badge variant="cyan">{badge}</Badge>}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1]">
            {title}
          </h2>
        </div>
        {description && (
          <div className="lg:col-span-5">
            <p className="text-offwhite-300 text-base sm:text-lg leading-relaxed">
              {description}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "space-y-4 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        {index && (
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
            // {index}
          </span>
        )}
        {category && (
          <span className="font-mono text-xs uppercase tracking-widest text-offwhite-300">
            {category}
          </span>
        )}
        {badge && <Badge variant="cyan">{badge}</Badge>}
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="text-offwhite-300 text-base sm:text-lg leading-relaxed pt-1">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
