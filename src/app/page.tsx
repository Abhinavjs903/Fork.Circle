import React from "react";
import HorizontalExperience from "@/components/home/HorizontalExperience";

export const metadata = {
  title: "FLUXON — BUILD. CONNECT. COLLABORATE.",
  description:
    "An independent technology community bridging student developers, hackathon organizers, colleges, startups, and corporate sponsors.",
};

export default function HomePage() {
  return (
    <div className="w-full lg:h-[calc(100svh-4rem)] lg:overflow-hidden relative">
      <HorizontalExperience />
    </div>
  );
}
