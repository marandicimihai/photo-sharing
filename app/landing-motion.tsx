"use client";

import { useEffect } from "react";

export default function LandingMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const notification = document.querySelector<HTMLButtonElement>(".suggestion-slip");
    let frame = 0;
    let lastTime = 0;
    let phase = 0;
    let offsetX = 0, offsetY = 0, velocityX = 0, velocityY = 0;
    let tilt = 0, tiltVelocity = 0;
    function floatNotification(time: number) {
      const dt = lastTime ? Math.min((time - lastTime) / 1000, .032) : 0;
      lastTime = time;
      if (notification && !preference.matches) {
        phase += dt * Math.PI / 3;
        velocityX += (-65 * offsetX - 8 * velocityX) * dt;
        velocityY += (-65 * offsetY - 8 * velocityY) * dt;
        tiltVelocity += (-65 * tilt - 8 * tiltVelocity) * dt;
        offsetX += velocityX * dt;
        offsetY += velocityY * dt;
        tilt += tiltVelocity * dt;
        notification.style.transform = `translate(${6 * Math.sin(phase) + offsetX}px, ${3 * Math.sin(2 * phase) + offsetY}px) rotate(${.45 * Math.sin(phase) + tilt}deg)`;
      }
      frame = requestAnimationFrame(floatNotification);
    }
    if (notification) frame = requestAnimationFrame(floatNotification);
    function pressNotification(event: PointerEvent | MouseEvent) {
      if (!notification || preference.matches) return;
      if (event.type === "click" && event.detail !== 0) return;
      const bounds = notification.getBoundingClientRect();
      const keyboard = event.type === "click";
      const x = keyboard ? 0 : Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      const y = keyboard ? 0 : Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      velocityX -= x * 320;
      velocityY -= Math.abs(y) < .15 ? 240 : y * 300;
      tiltVelocity -= x * 65;
    }
    notification?.addEventListener("pointerdown", pressNotification);
    notification?.addEventListener("click", pressNotification);
    const observer = new IntersectionObserver(
      (entries) => {
        const stagger = new Map<Element | null, number>();
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (preference.matches) continue;
          const parent = entry.target.parentElement;
          const index = stagger.get(parent) ?? 0;
          stagger.set(parent, index + 1);
          const animation = entry.target.animate(
            [
              { opacity: 0, translate: "0 22px" },
              { opacity: 1, translate: "0 0" },
            ],
            {
              duration: 500,
              delay: Math.min(index * 70, 210),
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );
    document.querySelectorAll(
      ".concept-copy > *, .phone-concept, .app-demo, .fits-heading, .feature-orbit, .questions > div:first-child > *, .faq-item, .signup-inner > *, .site-footer > *",
    ).forEach((element) => {
      observer.observe(element);
    });
    function stopMotion() {
      if (preference.matches) {
        offsetX = offsetY = velocityX = velocityY = tilt = tiltVelocity = 0;
        notification?.style.removeProperty("transform");
        animations.forEach((animation) => animation.cancel());
        animations.clear();
      }
    }
    preference.addEventListener("change", stopMotion);
    return () => {
      cancelAnimationFrame(frame);
      notification?.style.removeProperty("transform");
      notification?.removeEventListener("pointerdown", pressNotification);
      notification?.removeEventListener("click", pressNotification);
      observer.disconnect();
      preference.removeEventListener("change", stopMotion);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return null;
}
