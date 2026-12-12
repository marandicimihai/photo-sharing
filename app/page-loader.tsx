"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    let holdTimer = 0;
    let removeTimer = 0;
    let target = 0;
    let displayed = 0;
    let lastTime = 0;
    let finalStepTime = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resources = [
      document.fonts.ready,
      ...Array.from(document.querySelectorAll<HTMLImageElement>(".hero img"))
        .map((image) => image.decode()),
    ];
    let loaded = 0;
    resources.forEach((resource) => {
      void Promise.resolve(resource).catch(() => {}).then(() => {
        if (!cancelled) target = ++loaded / resources.length * 100;
      });
    });

    function tick(time: number) {
      const elapsed = lastTime ? time - lastTime : 0;
      lastTime = time;
      if (reduced) {
        displayed = target;
      } else if (displayed < 97) {
        displayed = Math.min(target, 97, displayed + elapsed / 2.5);
        if (displayed === 97) finalStepTime = time;
      } else if (target === 100 && time - finalStepTime >= 100) {
        displayed = Math.min(100, displayed + 1);
        finalStepTime = time;
      }
      setProgress(Math.floor(displayed));
      if (displayed < 100) {
        frame = requestAnimationFrame(tick);
        return;
      }
      holdTimer = window.setTimeout(() => {
        setComplete(true);
        removeTimer = window.setTimeout(() => setVisible(false), reduced ? 0 : 450);
      }, 100);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      clearTimeout(holdTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;
  return (
    <div className="page-loader" data-complete={complete} role="status" aria-label={complete ? "Page ready" : "Loading page"}>
      <div className="page-loader-dial" aria-hidden="true">
        <svg className="page-loader-ring" viewBox="0 0 200 200" fill="none">
          <circle className="page-loader-track" cx="100" cy="100" r="96" />
          <circle
            className="page-loader-progress"
            cx="100"
            cy="100"
            r="96"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - progress}
          />
        </svg>
        <span className="page-loader-value">{progress}<small>%</small></span>
      </div>
    </div>
  );
}
