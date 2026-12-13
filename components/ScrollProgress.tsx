"use client";
import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const f = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const p = h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1);
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      });
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", f); };
  }, []);
  return <div ref={bar} className="fixed top-0 left-0 z-[60] h-[3px] w-full origin-left bg-rose will-change-transform" style={{ transform: "scaleX(0)" }} />;
}
