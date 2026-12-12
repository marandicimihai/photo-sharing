"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import BrandLogo from "./brand-logo";

export default function BetaSlider() {
  const [value, setValue] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const betaLink = useRef<HTMLAnchorElement>(null);
  const readyToOpen = useRef(false);
  const dragging = useRef(false);
  const currentValue = useRef(0);
  const [travel, setTravel] = useState(0);
  const resetFrame = useRef(0);
  const resetTimer = useRef(0);
  const opened = useRef(false);

  function progressAt(clientX: number) {
    const bounds = input.current!.getBoundingClientRect();
    return Math.max(0, Math.min(100, (clientX - bounds.left - 28) / Math.max(1, bounds.width - 56) * 100));
  }

  function openBeta() {
    if (!readyToOpen.current) return;
    readyToOpen.current = false;
    betaLink.current?.click();
  }

  function stopReset() {
    cancelAnimationFrame(resetFrame.current);
    clearTimeout(resetTimer.current);
  }

  function returnToStart() {
    stopReset();
    opened.current = false;
    readyToOpen.current = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentValue.current = 0;
      setValue(0);
      return;
    }
    let previous = performance.now();
    function animate(now: number) {
      const elapsed = Math.min(now - previous, 64);
      previous = now;
      currentValue.current *= Math.exp(-elapsed / 100);
      if (currentValue.current < .1) currentValue.current = 0;
      setValue(currentValue.current);
      if (currentValue.current > 0) resetFrame.current = requestAnimationFrame(animate);
    }
    resetFrame.current = requestAnimationFrame(animate);
  }

  function cancelDrag() {
    if (!dragging.current || opened.current) return;
    dragging.current = false;
    returnToStart();
  }
  useEffect(() => {
    const element = input.current;
    if (!element) return;
    const measure = () => setTravel(Math.max(0, element.clientWidth - 56));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    const release = (event: PointerEvent) => {
      if (dragging.current) finish(progressAt(event.clientX));
    };
    const cancel = () => cancelDrag();
    window.addEventListener("pointerup", release, true);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", cancel);
    return () => {
      stopReset();
      observer.disconnect();
      window.removeEventListener("pointerup", release, true);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("blur", cancel);
    };
  }, []);
  const distance = travel * value / 100;
  // Rolling without slipping: angle in radians equals distance / radius.
  const rotation = distance / 28;
  function finish(current: number) {
    dragging.current = false;
    if (current >= 80) {
      stopReset();
      opened.current = true;
      readyToOpen.current = true;
      currentValue.current = 100;
      setValue(100);
      resetTimer.current = window.setTimeout(returnToStart, 1000);
      return;
    }
    returnToStart();
  }

  return (
    <div className="beta-slide" style={{ "--slide-progress": value / 100, "--slide-distance": `${distance}px`, "--slide-rotation": `${rotation}rad` } as CSSProperties}>
      <span className="beta-slide-fill" aria-hidden="true" />
      <span className="beta-slide-thumb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></span>
      <span className="beta-slide-label" aria-hidden="true">Slide to join beta testing</span>
      <a ref={betaLink} className="beta-slide-destination" href="https://testflight.apple.com/join/3abJU27q" target="_blank" rel="noopener noreferrer" aria-label="Join beta testing in a new tab"><BrandLogo /></a>
      <input ref={input} type="range" min="0" max="100" value={value}
        aria-label="Slide to join beta testing in a new tab"
        aria-valuetext={value >= 80 ? "Release to open TestFlight" : "Slide right to open TestFlight"}
        onChange={(event) => { currentValue.current = Number(event.currentTarget.value); setValue(currentValue.current); }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.preventDefault();
          stopReset();
          opened.current = false;
          readyToOpen.current = false;
          dragging.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!dragging.current) return;
          const next = progressAt(event.clientX);
          currentValue.current = next;
          setValue(next);
        }}
        onPointerUp={(event) => { if (dragging.current) finish(progressAt(event.clientX)); }}
        onTouchEnd={(event) => {
          if (dragging.current && event.changedTouches[0]) finish(progressAt(event.changedTouches[0].clientX));
          if (readyToOpen.current) {
            event.preventDefault();
            openBeta();
          }
        }}
        onClick={openBeta}
        onLostPointerCapture={cancelDrag}
        onPointerCancel={cancelDrag}
        onKeyUp={(event) => {
          if (["ArrowRight", "ArrowLeft", "End", "Home", "PageUp", "PageDown"].includes(event.key) && Number(event.currentTarget.value) >= 80) {
            finish(Number(event.currentTarget.value));
            readyToOpen.current = false;
            betaLink.current?.click();
          }
        }}
      />
    </div>
  );
}
