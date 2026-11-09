"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");

    const moveCursor = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      const position = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = position;
      ring.style.transform = position;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");

      const target = event.target;
      const isInteractive =
        target instanceof Element &&
        Boolean(
          target.closest(
            'a, button, input, textarea, select, summary, [role="button"], [data-cursor="interactive"]'
          )
        );
      ring.classList.toggle("is-active", isInteractive);
    };

    const hideCursor = () => {
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
      ring.classList.remove("is-active");
    };

    const pressCursor = () => ring.classList.add("is-pressed");
    const releaseCursor = () => ring.classList.remove("is-pressed");

    document.addEventListener("pointermove", moveCursor);
    document.addEventListener("pointerleave", hideCursor);
    document.addEventListener("pointerdown", pressCursor);
    document.addEventListener("pointerup", releaseCursor);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      document.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerleave", hideCursor);
      document.removeEventListener("pointerdown", pressCursor);
      document.removeEventListener("pointerup", releaseCursor);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}

export default CustomCursor;
