"use client";

import { useEffect, useRef } from "react";
import { renderFrame } from "./ascii-tooth-frames";

const FRAME_MS = 70;
const initialFrame = renderFrame(0);

/**
 * Hero illustration: the tooth drawn in "@", "!" and "." with a shine that
 * sweeps across it and sparkles that twinkle beside it. Decorative only.
 */
export default function AsciiTooth() {
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = preRef.current;
    const text = pre?.firstChild;
    if (!pre || !text) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let start = 0;
    let last = -Infinity;
    let visible = true;

    const tick = (now: number) => {
      if (!start) start = now;
      if (now - last >= FRAME_MS) {
        last = now;
        // Update the text node directly: no React re-render 14 times a second.
        text.nodeValue = renderFrame(now - start);
      }
      raf = requestAnimationFrame(tick);
    };

    // Only animate while the hero is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true;
        raf = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    });
    observer.observe(pre);
    raf = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      text.nodeValue = initialFrame;
    };
  }, []);

  return (
    <div className="@container w-full px-[6%]">
      <pre
        ref={preRef}
        aria-hidden="true"
        className="mx-auto w-fit font-mono leading-none font-bold text-teal-600 select-none"
        // 46 columns at ~0.6em each: 3.1cqw fills about 86% of the panel's width.
        style={{ fontSize: "3.1cqw" }}
      >
        {initialFrame}
      </pre>
    </div>
  );
}
