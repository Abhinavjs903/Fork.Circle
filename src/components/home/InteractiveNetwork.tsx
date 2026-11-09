"use client";

import { useState, type PointerEvent } from "react";

export interface NetworkNode {
  id: string;
  label: string;
  x: number;
  y: number;
  central?: boolean;
}

interface InteractiveNetworkProps {
  nodes: NetworkNode[];
  className?: string;
  mode?: "hub" | "proximity";
  activeNode?: string | null;
  onActiveNodeChange?: (nodeId: string | null) => void;
}

export function InteractiveNetwork({
  nodes,
  className = "",
  mode = "hub",
  activeNode: controlledActiveNode,
  onActiveNodeChange,
}: InteractiveNetworkProps) {
  const [localActiveNode, setLocalActiveNode] = useState<string | null>(null);
  const activeNode = onActiveNodeChange
    ? controlledActiveNode ?? null
    : localActiveNode;
  const centralNode = nodes.find((node) => node.central);

  const updateActiveNode = (nodeId: string | null) => {
    if (!onActiveNodeChange) setLocalActiveNode(nodeId);
    onActiveNodeChange?.(nodeId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const radius = Math.min(140, Math.max(72, bounds.width * 0.1));

    let nearestNode: NetworkNode | undefined;
    let nearestDistance = radius;

    for (const node of nodes) {
      const distance = Math.hypot(
        (node.x / 1000) * bounds.width - (event.clientX - bounds.left),
        (node.y / 140) * bounds.height - (event.clientY - bounds.top)
      );
      if (distance < nearestDistance) {
        nearestNode = node;
        nearestDistance = distance;
      }
    }

    const nextActiveNode = nearestNode?.id ?? null;
    if (activeNode !== nextActiveNode) updateActiveNode(nextActiveNode);
  };

  const visibleEdges = mode === "hub"
    ? centralNode
      ? nodes
          .filter((node) => !node.central)
          .map((node) => ({ from: centralNode, to: node }))
      : []
    : activeNode
      ? nodes.flatMap((node, index) =>
          nodes.slice(index + 1).flatMap((otherNode) => {
            const distance = Math.hypot(
              node.x - otherNode.x,
              node.y - otherNode.y
            );
            return distance <= 280 &&
              (node.id === activeNode || otherNode.id === activeNode)
              ? [{ from: node, to: otherNode }]
              : [];
          })
        )
      : [];
  const relatedNodeIds = new Set(
    visibleEdges.flatMap((edge) => [edge.from.id, edge.to.id])
  );
  const isNodeDimmed = (node: NetworkNode) =>
    Boolean(activeNode) &&
    (mode === "hub"
      ? !node.central && node.id !== activeNode
      : node.id !== activeNode && !relatedNodeIds.has(node.id));

  const networkLabel = nodes.map((node) => node.label).join(", ");

  return (
    <div
      className={`interactive-network ${className}`}
      role="img"
      aria-label={`Connection network linking ${networkLabel}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => updateActiveNode(null)}
    >
      <svg
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox="0 0 1000 140"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {visibleEdges.map((edge) => (
          <line
            key={`${edge.from.id}-${edge.to.id}`}
            x1={edge.from.x}
            y1={edge.from.y}
            x2={edge.to.x}
            y2={edge.to.y}
            className={`network-line${activeNode === edge.from.id || activeNode === edge.to.id ? " is-active" : ""}${activeNode && activeNode !== edge.from.id && activeNode !== edge.to.id ? " is-dimmed" : ""}`}
          />
        ))}
        {nodes.map((node) => (
          <circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={node.central ? 4 : 3}
            className={
              `network-point${activeNode === node.id ? " is-active" : ""}${isNodeDimmed(node) ? " is-dimmed" : ""}`
            }
          />
        ))}
      </svg>

      {nodes.map((node) => (
        <span
          key={node.id}
          className={`network-label${node.central ? " network-label-central" : ""}${activeNode === node.id ? " is-active" : ""}${isNodeDimmed(node) ? " is-dimmed" : ""}`}
          style={{
            left: `${(node.x / 1000) * 100}%`,
            top: `${(node.y / 140) * 100}%`,
          }}
        >
          {node.label}
        </span>
      ))}
    </div>
  );
}

export default InteractiveNetwork;
