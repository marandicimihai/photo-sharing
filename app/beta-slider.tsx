"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import BrandLogo from "./brand-logo";

export default function BetaSlider() {
  const [value, setValue] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const dragging = useRef(false);
  const [travel, setTravel] = useState(0);
  useEffect(() => {
    const element = input.current;
    if (!element) return;
    const measure = () => setTravel(Math.max(0, element.clientWidth - 56));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    const release = () => {
      if (dragging.current) finish(Number(element.value));
    };
    const cancel = () => { dragging.current = false; setValue(0); };
    const recover = (event: PointerEvent) => {
      if (dragging.current && event.buttons === 0) cancel();
    };
    window.addEventListener("pointerup", release, true);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", cancel);
    window.addEventListener("pointermove", recover);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointerup", release, true);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("blur", cancel);
      window.removeEventListener("pointermove", recover);
    };
  }, []);
  const distance = travel * value / 100;
  // Rolling without slipping: angle in radians equals distance / radius.
  const rotation = distance / 28;
  function finish(current: number) {
    dragging.current = false;
    if (current >= 95) {
      window.open("https://testflight.apple.com/join/3abJU27q", "_blank", "noopener,noreferrer");
    }
    setValue(0);
  }
  return (
    <div className="beta-slide" style={{ "--slide-progress": value / 100, "--slide-distance": `${distance}px`, "--slide-rotation": `${rotation}rad` } as CSSProperties}>
      <span className="beta-slide-fill" aria-hidden="true" />
      <span className="beta-slide-thumb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></span>
      <span className="beta-slide-label" aria-hidden="true">Slide to join beta testing</span>
      <span className="beta-slide-destination" aria-hidden="true"><BrandLogo /></span>
      <input ref={input} type="range" min="0" max="100" value={value}
        aria-label="Slide to join beta testing in a new tab"
        aria-valuetext={value >= 95 ? "Release to open TestFlight" : "Slide right to open TestFlight"}
        onChange={(event) => setValue(Number(event.currentTarget.value))}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          dragging.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onLostPointerCapture={() => { dragging.current = false; setValue(0); }}
        onPointerCancel={() => { dragging.current = false; setValue(0); }}
        onKeyUp={(event) => {
          if (["ArrowRight", "ArrowLeft", "End", "Home", "PageUp", "PageDown"].includes(event.key) && Number(event.currentTarget.value) >= 95) finish(Number(event.currentTarget.value));
        }}
      />
    </div>
  );
}
