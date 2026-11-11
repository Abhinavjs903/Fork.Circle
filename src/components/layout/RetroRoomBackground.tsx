"use client";

import { useEffect, useRef, useState } from "react";

const ROOM_IMAGES: Record<string, string> = {
  home: "/images/Home.png",
  partner: "/images/Partner.png",
  communities: "/images/Communities.png",
  about: "/images/About.png",
  team: "/images/Team.png",
};

export default function RetroRoomBackground() {
  const [activePanel, setActivePanel] = useState("home");
  const [previousPanel, setPreviousPanel] = useState<string | null>(null);
  const clearPreviousTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Warm the five static room images in the background to avoid a blank
    // frame when the visitor changes sections.
    Object.values(ROOM_IMAGES).forEach((src) => {
      const image = new Image();
      image.src = src;
    });

    const handlePanelChange = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      const nextPanel = detail?.id;
      if (!nextPanel || !ROOM_IMAGES[nextPanel] || nextPanel === activePanel) return;

      setPreviousPanel(activePanel);
      setActivePanel(nextPanel);

      if (clearPreviousTimer.current) clearTimeout(clearPreviousTimer.current);
      clearPreviousTimer.current = setTimeout(() => setPreviousPanel(null), 720);
    };

    window.addEventListener("fluxon-panel-change", handlePanelChange);
    return () => {
      window.removeEventListener("fluxon-panel-change", handlePanelChange);
      if (clearPreviousTimer.current) clearTimeout(clearPreviousTimer.current);
    };
  }, [activePanel]);

  return (
    <div className="retro-room-background" aria-hidden="true">
      {previousPanel && (
        <div
          className="retro-room-background__image retro-room-background__image--previous"
          style={{ backgroundImage: `url("${ROOM_IMAGES[previousPanel]}")` }}
        />
      )}
      <div
        key={activePanel}
        className="retro-room-background__image retro-room-background__image--active"
        style={{ backgroundImage: `url("${ROOM_IMAGES[activePanel]}")` }}
      />
      <div className="retro-room-static" />
      <div className="retro-room-vignette" />
    </div>
  );
}
