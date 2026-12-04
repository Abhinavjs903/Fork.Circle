"use client";

import { useState } from "react";

type NetworkNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  kind: "core" | "partner" | "support";
};

const HOME_NODES: NetworkNode[] = [
  { id: "organisers", label: "Hackathon organisers", x: 8, y: 49, kind: "partner" },
  { id: "companies", label: "Technology companies", x: 92, y: 49, kind: "partner" },
  { id: "communities", label: "Student communities", x: 50, y: 7, kind: "partner" },
  { id: "opportunities", label: "Sponsorship opportunities", x: 50, y: 91, kind: "partner" },
  { id: "funding", label: "Funding", x: 14, y: 20, kind: "support" },
  { id: "goodies", label: "Goodies", x: 31, y: 8, kind: "support" },
  { id: "credits", label: "Credits", x: 69, y: 8, kind: "support" },
  { id: "prizes", label: "Prizes", x: 86, y: 20, kind: "support" },
  { id: "mentorship", label: "Mentorship", x: 17, y: 79, kind: "support" },
  { id: "industry", label: "Industry connections", x: 83, y: 79, kind: "support" },
];

const COMMUNITY_NODES: NetworkNode[] = [
  { id: "student-developers", label: "Communities", x: 10, y: 49, kind: "partner" },
  { id: "hackathons", label: "Hackathon communities", x: 31, y: 14, kind: "partner" },
  { id: "fork-circle", label: "Fork Circle", x: 50, y: 49, kind: "core" },
  { id: "technical-societies", label: "College technical societies", x: 69, y: 14, kind: "partner" },
  { id: "open-source", label: "Open source communities", x: 90, y: 49, kind: "partner" },
  { id: "innovation", label: "Builder & innovation communities", x: 50, y: 86, kind: "partner" },
];

interface EcosystemNetworkProps {
  variant: "home" | "communities";
}

export default function EcosystemNetwork({
  variant,
}: EcosystemNetworkProps) {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const nodes = variant === "home" ? HOME_NODES : COMMUNITY_NODES;
  const core =
    variant === "home"
      ? { x: 50, y: 49 }
      : nodes.find((node) => node.kind === "core")!;

  const activate = (id: string | null) => setActiveNode(id);

  return (
    <div
      className={`fx-network fx-network--${variant}`}
      role="group"
      aria-label={
        variant === "home"
          ? "Interactive Fork Circle sponsorship ecosystem"
          : "Interactive map of communities connected by Fork Circle"
      }
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          "--pointer-x",
          `${((event.clientX - bounds.left) / bounds.width) * 100}%`
        );
        event.currentTarget.style.setProperty(
          "--pointer-y",
          `${((event.clientY - bounds.top) / bounds.height) * 100}%`
        );
      }}
      onPointerLeave={() => {
        activate(null);
      }}
    >
      <div className="fx-network__glow" aria-hidden="true" />
      <svg
        className="fx-network__lines"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {nodes
          .filter((node) =>
            variant === "home" ? node.kind !== "core" : node.id !== "fork-circle"
          )
          .map((node) => (
            <line
              key={node.id}
              x1={core.x}
              y1={core.y}
              x2={node.x}
              y2={node.y}
              className={
                activeNode === node.id || activeNode === "fork-circle"
                  ? "is-active"
                  : activeNode
                    ? "is-dimmed"
                    : ""
              }
            />
          ))}
      </svg>

      <div
        className="fx-network__core"
        style={{ left: `${core.x}%`, top: `${core.y}%` }}
        onPointerEnter={() => activate("fork-circle")}
      >
        <span className="fx-network__core-orbit" aria-hidden="true" />
        <span>{variant === "home" ? "Fork Circle" : "Fork Circle"}</span>
        <small>{variant === "home" ? "THE CONNECTIVE LAYER" : "CONNECTING COMMUNITIES"}</small>
      </div>

      {nodes
        .filter((node) => node.kind !== "core")
        .map((node) => (
          <button
            key={node.id}
            type="button"
            className={`fx-network__node fx-network__node--${node.kind}${activeNode && activeNode !== node.id && activeNode !== "fork-circle" ? " is-dimmed" : ""}${activeNode === node.id ? " is-active" : ""}`}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            data-edge={node.x < 20 ? "left" : node.x > 80 ? "right" : undefined}
            onPointerEnter={() => activate(node.id)}
            onFocus={() => activate(node.id)}
            onBlur={() => activate(null)}
            onClick={() =>
              activate(activeNode === node.id ? null : node.id)
            }
            aria-pressed={activeNode === node.id}
          >
            <span className="fx-network__node-dot" aria-hidden="true" />
            <span>{node.label}</span>
          </button>
        ))}

      <p className="fx-network__caption">
        {variant === "home"
          ? "A shared network for hackathon sponsorships and partnerships."
          : "A shared network for ideas, people and opportunities."}
      </p>
    </div>
  );
}
