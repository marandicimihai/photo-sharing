"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import BrandLogo from "./brand-logo";

export default function BetaSlider() {
  const [value, setValue] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const dragging = useRef(false);
  const currentValue = useRef(0);
  const [travel, setTravel] = useState(0);
  useEffect(() => {
    const element = input.current;
    if (!element) return;
    const measure = () => setTravel(Math.max(0, element.clientWidth - 56));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    const release = () => {
      if (dragging.current) finish(currentValue.current);
    };
    const cancel = () => { dragging.current = false; currentValue.current = 0; setValue(0); };
    window.addEventListener("pointerup", release, true);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", cancel);
    return () => {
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
      window.location.assign("https://testflight.apple.com/join/3abJU27q");
    }
    currentValue.current = 0;
    setValue(0);
  }
  return (
    <div className="beta-slide" style={{ "--slide-progress": value / 100, "--slide-distance": `${distance}px`, "--slide-rotation": `${rotation}rad` } as CSSProperties}>
      <span className="beta-slide-fill" aria-hidden="true" />
      <span className="beta-slide-thumb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></span>
      <span className="beta-slide-label" aria-hidden="true">Slide to join beta testing</span>
      <span className="beta-slide-destination" aria-hidden="true"><BrandLogo /></span>
      <input ref={input} type="range" min="0" max="100" value={value}
        aria-label="Slide to join beta testing"
        aria-valuetext={value >= 80 ? "Release to open TestFlight" : "Slide right to open TestFlight"}
        onChange={(event) => { currentValue.current = Number(event.currentTarget.value); setValue(currentValue.current); }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.preventDefault();
          dragging.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!dragging.current) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const next = Math.max(0, Math.min(100, (event.clientX - bounds.left - 28) / Math.max(1, bounds.width - 56) * 100));
          currentValue.current = next;
          setValue(next);
        }}
        onPointerUp={() => { if (dragging.current) finish(currentValue.current); }}
        onLostPointerCapture={() => { dragging.current = false; currentValue.current = 0; setValue(0); }}
        onPointerCancel={() => { dragging.current = false; currentValue.current = 0; setValue(0); }}
        onKeyUp={(event) => {
          if (["ArrowRight", "ArrowLeft", "End", "Home", "PageUp", "PageDown"].includes(event.key) && Number(event.currentTarget.value) >= 80) finish(Number(event.currentTarget.value));
        }}
      />
    </div>
  );
}
