
import React from "react";
import SponsorshipExperience from "@/components/home/SponsorshipExperience";
import CrtIntro from "@/components/home/CrtIntro";
import RetroRoomBackground from "@/components/layout/RetroRoomBackground";

export const metadata = {
  title: "FLUXON — Hackathon Sponsorships & Partnerships",
  description:
    "FLUXON helps hackathons and communities connect with relevant sponsors, companies and partners.",
};

export default function HomePage() {
  return (
    <div className="w-full lg:h-[100svh] lg:overflow-hidden relative isolate">
      {/* Retro CRT room background */}
      <RetroRoomBackground />

      {/* Main homepage content */}
      <div className="relative z-10">
        <CrtIntro />
        <SponsorshipExperience />
      </div>
    </div>
  );
}
