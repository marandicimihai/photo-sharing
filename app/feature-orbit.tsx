"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const names = ["Automatic proximity detection", "Everyone’s photos", "Looking back"];

export default function FeatureOrbit({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [mobile, setMobile] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const physics = useRef({ position: 0, velocity: 0, lastInput: 0, dragging: false, x: 0, time: 0, target: null as number | null });
  const reducedMotion = useRef(false);
  const snapSpacing = useRef(1);

  function rotate(direction: number) {
    const motion = physics.current;
    const spacing = snapSpacing.current;
    motion.target = (Math.round((motion.target ?? motion.position) / spacing) + direction) * spacing;
    motion.velocity = 0;
  }

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const updateMobile = () => {
      setMobile(mobileQuery.matches);
      snapSpacing.current = mobileQuery.matches ? 2 : 1;
      const motion = physics.current;
      motion.target = Math.round(motion.position / snapSpacing.current) * snapSpacing.current;
    };
    updateMobile();
    mobileQuery.addEventListener("change", updateMobile);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => { reducedMotion.current = preference.matches; };
    updatePreference();
    preference.addEventListener("change", updatePreference);
    let frame = 0;
    let previous = performance.now();
    const animate = (now: number) => {
      const dt = Math.min(now - previous, 32);
      previous = now;
      const motion = physics.current;
      if (!motion.dragging && now - motion.lastInput > 0) {
        if (motion.target !== null || Math.abs(motion.velocity) < 0.00015 || reducedMotion.current) {
          // Phones use three single-front stops; desktop alternates across six stops.
          const spacing = snapSpacing.current;
          const target = motion.target ?? Math.round(motion.position / spacing) * spacing;
          motion.target = target;
          const distance = target - motion.position;
          motion.position += reducedMotion.current ? distance : distance * (1 - Math.exp(-dt / 90));
          motion.velocity = 0;
          if (Math.abs(distance) < 0.0001) {
            motion.position = target;
            motion.target = null;
          }
        } else {
          motion.position += motion.velocity * dt;
          motion.velocity *= Math.exp(-dt / 340);
        }
        setStep(motion.position);
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX : event.shiftKey ? event.deltaY : 0;
      if (!delta) return;
      event.preventDefault();
      const motion = physics.current;
      const now = performance.now();
      const elapsed = Math.max(8, Math.min(now - motion.lastInput, 40));
      const movement = delta / 520;
      motion.position += movement;
      motion.velocity = Math.max(-0.012, Math.min(0.012, motion.velocity * 0.45 + movement / elapsed * 0.55));
      motion.lastInput = now;
      motion.target = null;
      setStep(motion.position);
    };
    const release = () => {
      const motion = physics.current;
      if (!motion.dragging) return;
      motion.dragging = false;
      if (performance.now() - motion.time > 100) motion.velocity = 0;
    };
    const cancel = () => {
      physics.current.dragging = false;
      physics.current.velocity = 0;
    };
    const recover = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && physics.current.dragging && event.buttons === 0) cancel();
    };
    window.addEventListener("pointerup", release, true);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", cancel);
    window.addEventListener("pointermove", recover);
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointerup", release, true);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("blur", cancel);
      window.removeEventListener("pointermove", recover);
      mobileQuery.removeEventListener("change", updateMobile);
      preference.removeEventListener("change", updatePreference);
      element.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div className="feature-orbit" role="region" aria-roledescription="carousel" aria-label="From being together to looking back">
      <div
        ref={viewport}
        className="orbit-viewport"
        tabIndex={0}
        aria-label="Swipe or scroll horizontally to rotate features. Use left and right arrow keys."
        onKeyDown={(event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          event.preventDefault();
          rotate(event.key === "ArrowRight" ? 1 : -1);
        }}
        onDragStart={(event) => event.preventDefault()}
        onLostPointerCapture={() => {
          physics.current.dragging = false;
        }}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" && event.button !== 0) return;
          const motion = physics.current;
          motion.dragging = true;
          motion.x = event.clientX;
          motion.time = performance.now();
          motion.velocity = 0;
          motion.target = null;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const motion = physics.current;
          if (!motion.dragging) return;
          if (event.pointerType === "mouse" && event.buttons === 0) { motion.dragging = false; motion.velocity = 0; return; }
          const now = performance.now();
          const movement = (motion.x - event.clientX) / (mobile ? 120 : 360);
          const elapsed = Math.max(8, now - motion.time);
          motion.position += movement;
          motion.velocity = Math.max(-0.012, Math.min(0.012, motion.velocity * 0.3 + movement / elapsed * 0.7));
          motion.x = event.clientX;
          motion.time = now;
          motion.lastInput = now;
          setStep(motion.position);
        }}
        onPointerUp={() => {
          const motion = physics.current;
          motion.dragging = false;
          if (performance.now() - motion.time > 100) motion.velocity = 0;
        }}
        onPointerCancel={() => {
          physics.current.dragging = false;
          physics.current.velocity = 0;
        }}
      >
        {Children.map(children, (child, index) => {
          const angle = ((mobile ? 0 : -60) + index * 120 - step * 60) * Math.PI / 180;
          const depth = Math.cos(angle);
          return (
            <div className="orbit-feature" role="group" aria-roledescription="slide" aria-label={`${index + 1} of 3: ${names[index]}`}
              style={{
                transform: `translate(-50%, -50%) translateX(${mobile ? `calc(var(--orbit-radius) * ${Math.sin(angle)})` : `${Math.sin(angle) * 64}%`}) translateY(${(mobile ? (1 - depth) * -28 : -Math.min(depth, 0) * 24)}px)`,
                zIndex: Math.round((depth + 1) * 10),
                opacity: 1,
              }}>
              {child}
            </div>
          );
        })}
      </div>
      <div className="orbit-controls">
        <button type="button" aria-label="Rotate features left" onClick={() => rotate(-1)}>←</button>
        <span>Drag to explore</span>
        <button type="button" aria-label="Rotate features right" onClick={() => rotate(1)}>→</button>
      </div>
    </div>
  );
}
