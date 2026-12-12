"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; size: number; brightness: number; sparkle: boolean };

export default function BetaParticles() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const surface = canvas.current;
    const section = surface?.parentElement;
    const context = surface?.getContext("2d");
    if (!surface || !section || !context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(any-pointer: fine)");
    const stars: Star[] = Array.from({ length: 340 }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 2 - 1,
      size: 0.5 + Math.random() * 0.8,
      brightness: 0.15 + Math.random() * 0.4,
      sparkle: Math.random() > 0.96,
    }));
    let width = 0;
    let height = 0;
    let frame = 0;
    let yaw = 0;
    let pitch = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let previous = 0;
    let visible = false;

    const paint = () => {
      context.clearRect(0, 0, width, height);
      const sinY = Math.sin(yaw), cosY = Math.cos(yaw);
      const sinX = Math.sin(pitch), cosX = Math.cos(pitch);
      const spreadX = width * 0.7;
      const spreadY = height * 0.85;
      const depth = Math.max(width, height) * 0.32;
      const focal = Math.max(width, height) * 1.5;
      for (const star of stars) {
        const originalX = star.x * spreadX;
        const originalY = star.y * spreadY;
        const originalZ = star.z * depth;
        const rotatedX = originalX * cosY + originalZ * sinY;
        const rotatedZ = originalZ * cosY - originalX * sinY;
        const rotatedY = originalY * cosX - rotatedZ * sinX;
        const z = originalY * sinX + rotatedZ * cosX;
        const perspective = focal / (focal + z);
        const x = width / 2 + rotatedX * perspective;
        const y = height / 2 + rotatedY * perspective;
        const size = star.size * perspective;
        context.fillStyle = `rgba(235,233,245,${star.brightness})`;
        context.beginPath();
        if (star.sparkle) {
          for (let index = 0; index < 8; index++) {
            const angle = index * Math.PI / 4;
            const radius = index % 2 ? size * 0.3 : size * 2;
            const sx = x + Math.cos(angle) * radius;
            const sy = y + Math.sin(angle) * radius;
            if (index === 0) context.moveTo(sx, sy);
            else context.lineTo(sx, sy);
          }
          context.closePath();
        } else context.arc(x, y, size, 0, Math.PI * 2);
        context.fill();
      }
    };
    const animate = (now: number) => {
      const dt = Math.min(now - previous, 40);
      previous = now;
      if (!motion.matches) {
        for (const star of stars) {
          // A slow upward drift, with nearer stars moving a little faster.
          star.y -= dt * 0.000018 * (1.2 - star.z * 0.4);
          if (star.y < -1) star.y += 2;
        }
      }
      const ease = 1 - Math.exp(-dt / 180);
      yaw += (targetYaw - yaw) * ease;
      pitch += (targetPitch - pitch) * ease;
      paint();
      if (visible && !document.hidden && !motion.matches) {
        frame = requestAnimationFrame(animate);
      } else frame = 0;
    };
    const start = () => {
      if (!frame && visible && !document.hidden && !motion.matches) {
        previous = performance.now();
        frame = requestAnimationFrame(animate);
      }
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = section.clientWidth;
      height = section.clientHeight;
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    };
    const onMove = (event: PointerEvent) => {
      if (motion.matches || !pointer.matches || event.pointerType === "touch") return;
      const bounds = section.getBoundingClientRect();
      targetYaw = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.36;
      targetPitch = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.24;
      start();
    };
    const reset = () => {
      targetYaw = targetPitch = 0;
      if (motion.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        yaw = pitch = 0;
        paint();
      } else start();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(section);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else { cancelAnimationFrame(frame); frame = 0; }
    });
    visibilityObserver.observe(section);
    const onVisibility = () => {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);
  return <canvas className="beta-particles" ref={canvas} aria-hidden="true" />;
}
