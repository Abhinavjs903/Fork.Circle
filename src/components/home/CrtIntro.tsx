"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

const SESSION_KEY = "fluxon-crt-intro-seen";
const FULL_DURATION = 3000;
const REDUCED_DURATION = 850;

export default function CrtIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isSkipping, setIsSkipping] = useState(false);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didStartRef = useRef(false);

  const finishIntro = useCallback((skip = false) => {
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    setIsLeaving(true);
    setIsSkipping(skip);
    leaveTimerRef.current = setTimeout(() => {
      setIsVisible(false);
      setIsLeaving(false);
      setIsSkipping(false);
      // Resume background motion only after the intro has fully exited.
      document.documentElement.classList.remove("fluxon-intro-active");
    }, skip ? 500 : 250);
  }, []);

  useEffect(() => {
    if (didStartRef.current) return;
    didStartRef.current = true;
    // Pause decorative CRT screens while the intro overlay is in the foreground.
    document.documentElement.classList.add("fluxon-intro-active");

    // The intro is rendered in the initial HTML so it covers the page before
    // hydration. Returning visitors are released immediately after this check.
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) {
        setIsVisible(false);
        document.documentElement.classList.remove("fluxon-intro-active");
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, "true");
    } catch (error) {
      console.warn("FLUXON intro could not access sessionStorage.", error);
    }
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const duration = reducedMotion ? REDUCED_DURATION : FULL_DURATION;
    const focusFrame = window.requestAnimationFrame(() =>
      skipButtonRef.current?.focus()
    );

    finishTimerRef.current = setTimeout(() => finishIntro(), duration);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
      document.documentElement.classList.remove("fluxon-intro-active");
    };
  }, [finishIntro]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      finishIntro(true);
    } else if (event.key === "Tab") {
      event.preventDefault();
      skipButtonRef.current?.focus();
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className={`crt-intro${isLeaving ? " is-leaving" : ""}${isSkipping ? " is-skipping" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="FLUXON signal intro"
      onKeyDown={handleKeyDown}
    >
      <div className="crt-intro__ambience" aria-hidden="true" />
      <button
        ref={skipButtonRef}
        className="crt-intro__skip"
        type="button"
        onClick={() => finishIntro(true)}
      >
        Skip intro <span aria-hidden="true">↗</span>
      </button>

      <div className="crt-intro__stage" aria-hidden="true">
        <div className="crt-intro__antenna">
          <span />
          <span />
        </div>
        <div className="crt-intro__television">
          <div className="crt-intro__screen-bezel">
            <div className="crt-intro__screen">
              <div className="crt-intro__noise" />
              <div className="crt-intro__scanlines" />
              <div className="crt-intro__interference" />
              <div className="crt-intro__signal">
                <span className="crt-intro__signal-lost">SIGNAL LOST...</span>
                <span className="crt-intro__searching">
                  SEARCHING FOR SIGNAL...
                </span>
                <span className="crt-intro__acquired">SIGNAL ACQUIRED</span>
                <span className="crt-intro__progress">
                  <i />
                </span>
                <span className="crt-intro__identity">
                  <strong>FLUXON</strong>
                  <small>BUILD. CONNECT. COLLABORATE.</small>
                </span>
              </div>
              <div className="crt-intro__flash" />
              <div className="crt-intro__glass-reflection" />
            </div>
          </div>
          <div className="crt-intro__controls">
            <span className="crt-intro__power-light" />
            <i className="crt-intro__dial" />
            <i className="crt-intro__dial" />
            <span className="crt-intro__speaker" />
            <span className="crt-intro__brand">FLUXON / 01</span>
          </div>
        </div>
        <div className="crt-intro__shadow" />
      </div>
    </div>
  );
}
