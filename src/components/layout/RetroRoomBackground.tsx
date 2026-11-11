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
  const activePanelRef = useRef("home");
  const clearPreviousTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;

    // Preload and decode every backdrop before it is needed.
    Object.values(ROOM_IMAGES).forEach((src) => {
      const image = new Image();
      image.src = src;
      if ("decode" in image) image.decode().catch(() => undefined);
    });

    const handlePanelChange = (event: Event) => {
      const nextPanel = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (!nextPanel || !ROOM_IMAGES[nextPanel] || nextPanel === activePanelRef.current) return;

      const previous = activePanelRef.current;
      activePanelRef.current = nextPanel;
      setPreviousPanel(previous);
      setActivePanel(nextPanel);

      if (clearPreviousTimer.current) clearTimeout(clearPreviousTimer.current);
      clearPreviousTimer.current = setTimeout(() => {
        if (!cancelled) setPreviousPanel(null);
      }, 760);
    };

    window.addEventListener("fluxon-panel-change", handlePanelChange);
    return () => {
      cancelled = true;
      window.removeEventListener("fluxon-panel-change", handlePanelChange);
      if (clearPreviousTimer.current) clearTimeout(clearPreviousTimer.current);
    };
  }, []);

  return (
    <div className="retro-room-background" aria-hidden="true">
      {previousPanel && (
        <div
          key={`previous-${previousPanel}`}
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
