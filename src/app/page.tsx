import React from "react";
import SponsorshipExperience from "@/components/home/SponsorshipExperience";
import CrtIntro from "@/components/home/CrtIntro";

export const metadata = {
  title: "FLUXON — Hackathon Sponsorships & Partnerships",
  description:
    "FLUXON helps hackathons and communities connect with relevant sponsors, companies and partners.",
};

export default function HomePage() {
  return (
    <div className="w-full lg:h-[100svh] lg:overflow-hidden relative">
      <CrtIntro />
      <SponsorshipExperience />
    </div>
  );
}
