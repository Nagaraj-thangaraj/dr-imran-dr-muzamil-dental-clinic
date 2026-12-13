"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** classes for the outer (perspective) wrapper, e.g. "h-full" so grid items stay equal height */
  className?: string;
  /** classes for the inner element that actually rotates */
  innerClassName?: string;
  /** max tilt in degrees */
  max?: number;
  /** perspective depth in px (smaller = more dramatic) */
  perspective?: number;
  /** border radius of the tilting element (needed so the glare is clipped correctly) */
  radius?: string;
  /** moving light reflection that follows the cursor */
  glare?: boolean;
};

/**
 * Real 3D tilt. Children can pop out of the card with the .z1 .z2 .z3 .z4 utilities (translateZ).
 * Only reacts to a mouse/pen, so touch scrolling is never blocked. Touch screens get the static
 * layered depth (shadows + translateZ layers) instead.
 */
export default function Tilt({ children, className = "", innerClassName = "", max = 8, perspective = 1000, radius = "1.5rem", glare = true }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const node = el.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = node.getBoundingClientRect();
      const px = (clientX - r.left) / r.width;
      const py = (clientY - r.top) / r.height;
      node.dataset.active = "true";
      node.style.setProperty("--rx", `${((0.5 - py) * max * 2).toFixed(2)}deg`);
      node.style.setProperty("--ry", `${((px - 0.5) * max * 2).toFixed(2)}deg`);
      node.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      node.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });
  };
  const leave = () => {
    const node = el.current;
    if (!node) return;
    cancelAnimationFrame(raf.current);
    node.dataset.active = "false";
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
  };

  return (
    <div className={className} style={{ perspective: `${perspective}px` } as CSSProperties}>
      <div ref={el} className={`tilt h-full ${innerClassName}`} style={{ borderRadius: radius }} onPointerMove={move} onPointerLeave={leave} onPointerCancel={leave}>
        {children}
        {glare && <span aria-hidden className="tilt-glare" />}
      </div>
    </div>
  );
}
