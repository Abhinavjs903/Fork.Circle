
import React from "react";
import SponsorshipExperience from "@/components/home/SponsorshipExperience";
import RetroRoomBackground from "@/components/layout/RetroRoomBackground";

export const metadata = {
  title: "Fork Circle — Hackathon Sponsorships & Partnerships",
  description:
    "Fork Circle helps hackathons and communities connect with relevant sponsors, companies and partners.",
};

export default function HomePage() {
  return (
    <div className="w-full lg:h-[100svh] lg:overflow-hidden relative isolate">
      {/* Retro CRT room background */}
      <RetroRoomBackground />

      {/* Main homepage content */}
      {/* Main experience starts after a short, lightweight background settle delay. */}
      <div className="relative z-10">
        <SponsorshipExperience />
      </div>
    </div>
  );
}
