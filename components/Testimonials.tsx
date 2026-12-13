"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { clinic, testimonials } from "@/lib/clinic";
import { StarIcon, ArrowRightIcon, PauseIcon, PlayIcon } from "./Icons";

const avatarColors = ["bg-orchid", "bg-rose", "bg-plum-700", "bg-plum"];
const AUTOPLAY_MS = 5500;
const n = testimonials.length;

type Layout = { cardW: number; step: number; angle: number; depth: number; reach: number; perspective: number };

/** Everything that changes with screen size lives here, so the carousel is responsive without media queries. */
function layoutFor(w: number): Layout {
  if (w < 640) {
    const cardW = Math.min(w * 0.8, 340);
    return { cardW, step: cardW * 0.8, angle: 34, depth: 120, reach: 1, perspective: 1000 };
  }
  if (w < 1024) {
    const cardW = Math.min(w * 0.5, 420);
    return { cardW, step: cardW * 0.82, angle: 38, depth: 150, reach: 1, perspective: 1200 };
  }
  const cardW = Math.min(w * 0.34, 480);
  return { cardW, step: cardW * 0.76, angle: 42, depth: 180, reach: 2, perspective: 1400 };
}

/** shortest signed distance from the active slide, so the ring wraps around */
const circular = (i: number, active: number) => {
  let d = (i - active) % n;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
};

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [layout, setLayout] = useState<Layout>(() => layoutFor(1200));
  const [ready, setReady] = useState(false);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const drag = useRef({ id: -1, x0: 0, captured: false });
  const justDragged = useRef(false);
  const prevActive = useRef(0);

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), []);
  const next = useCallback(() => setActive((a) => (a + 1) % n), []);
  const prev = useCallback(() => setActive((a) => (a - 1 + n) % n), []);

  // responsive: measure the stage and recompute card size / spacing / angle
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => { setLayout(layoutFor(el.clientWidth)); setReady(true); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // reduced motion, off-screen and background-tab awareness (autoplay only runs when it is actually visible)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    if (root.current) io.observe(root.current);
    return () => { mq.removeEventListener("change", onMq); document.removeEventListener("visibilitychange", onVis); io.disconnect(); };
  }, []);

  // remember which slide was in front on the previous commit (used to detect the slide that wraps round the back)
  useEffect(() => { prevActive.current = active; });

  const playing = !userPaused && !hovering && !focused && !dragging && inView && tabVisible && !reduced;
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [playing, active, next]);

  // ---- pointer: drag / swipe + subtle whole-stage 3D parallax from the mouse ----
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { id: e.pointerId, x0: e.clientX, captured: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d.id === e.pointerId) {
      const delta = e.clientX - d.x0;
      if (!d.captured && Math.abs(delta) > 6) {
        d.captured = true;
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      if (d.captured) setDx(delta);
    }
    if (e.pointerType === "mouse" && !reduced && group.current && !d.captured) {
      const r = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      group.current.style.setProperty("--rx", `${(-py * 5).toFixed(2)}deg`);
      group.current.style.setProperty("--ry", `${(px * 7).toFixed(2)}deg`);
    }
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    drag.current = { id: -1, x0: 0, captured: false };
    if (d.captured) {
      justDragged.current = true;
      window.setTimeout(() => { justDragged.current = false; }, 0);
      let k = Math.round(-dx / layout.step);
      if (k === 0 && Math.abs(dx) > 40) k = dx < 0 ? 1 : -1;
      if (k !== 0) setActive((a) => (((a + k) % n) + n) % n);
    }
    setDx(0);
    setDragging(false);
  };
  const resetParallax = () => {
    group.current?.style.setProperty("--rx", "0deg");
    group.current?.style.setProperty("--ry", "0deg");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(n - 1); }
  };

  return (
    <section ref={root} id="testimonials" className="section relative overflow-hidden bg-tile">
      {/* background orbs sit at different depths for a layered feel */}
      <div aria-hidden className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-petal/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-16 h-96 w-96 rounded-full bg-orchid/15 blur-3xl" />

      <div className="wrap relative">
        <div className="grid items-end gap-4 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <h2 className="h2">Testimonials</h2>
          <p className="text-lg leading-relaxed">Real Google reviews from patients who trusted us with their smile.</p>
        </div>
      </div>

      {/* full-bleed 3D stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Patient testimonials"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => { setHovering(false); resetParallax(); }}
        onFocus={(e) => setFocused(e.currentTarget.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
        className="relative mt-10 rounded-3xl outline-offset-[-4px] md:mt-14"
      >
        <div
          ref={stage}
          className="select-none overflow-visible px-0 py-6 [touch-action:pan-y]"
          style={{ perspective: `${layout.perspective}px`, opacity: ready ? 1 : 0, transition: "opacity .5s ease" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={(e) => { if (e.pointerType === "mouse" && !drag.current.captured) resetParallax(); }}
        >
          <div
            ref={group}
            aria-live={playing ? "off" : "polite"}
            className="p3d grid cursor-grab items-stretch justify-items-center active:cursor-grabbing"
            style={{
              transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
              transition: dragging ? "none" : "transform .6s cubic-bezier(.22,1,.36,1)",
            }}
          >
            {testimonials.map((t, i) => {
              const isActive = i === active;
              const shift = circular(active, prevActive.current);
              const wrapped = Math.abs(circular(i, active) - (circular(i, prevActive.current) - shift)) > 0.01;
              const o = circular(i, active) + dx / layout.step; // fractional while dragging
              const a = Math.abs(o);
              const side = Math.max(-1, Math.min(1, o)); // -1 .. 1, drives the rotation
              const vis = a <= layout.reach ? 1 : Math.max(0, 1 - (a - layout.reach));
              const transform = `translate3d(${(o * layout.step).toFixed(1)}px,0,${(-Math.min(a, 3) * layout.depth).toFixed(1)}px) rotateY(${(-side * layout.angle).toFixed(2)}deg) scale(${(1 - Math.min(a, 3) * 0.06).toFixed(3)})`;
              return (
                <div
                  key={t.name}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Review ${i + 1} of ${n}`}
                  aria-hidden={!isActive}
                  onClick={() => { if (!justDragged.current && !isActive) go(i); }}
                  className="p3d [grid-area:1/1]"
                  style={{
                    width: layout.cardW,
                    transform,
                    opacity: vis,
                    zIndex: 20 - Math.round(a * 4),
                    transition: dragging || wrapped ? "none" : "transform .8s cubic-bezier(.22,1,.36,1), opacity .6s ease",
                    pointerEvents: vis > 0.05 ? "auto" : "none",
                    cursor: isActive ? undefined : "pointer",
                  }}
                >
                  <figure className={`p3d relative flex h-full flex-col rounded-3xl bg-white p-6 ring-1 sm:p-8 ${isActive ? "ring-orchid/30 shadow-[0_40px_60px_-30px_rgba(42,17,56,.5)]" : "ring-plum/10 shadow-[0_24px_40px_-28px_rgba(42,17,56,.4)]"}`}>
                    {/* slab thickness: two plates stacked behind the card */}
                    <span aria-hidden className="zb1 pointer-events-none absolute inset-0 rounded-3xl bg-plum/15" />
                    <span aria-hidden className="zb2 pointer-events-none absolute inset-0 rounded-3xl bg-plum/10" />

                    <span aria-hidden className="z2 pointer-events-none absolute right-5 top-2 select-none font-display text-[6.5rem] leading-none text-petal/70 sm:text-[8rem]">&rdquo;</span>

                    <div className="z1 relative flex w-fit gap-0.5 text-[#FBBC04]" role="img" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((s) => <StarIcon key={s} className="h-5 w-5 drop-shadow-sm" />)}
                    </div>
                    <blockquote className="relative mt-4 flex-1 break-words text-[15px] leading-relaxed text-slate-600 sm:text-base">{t.text}</blockquote>
                    <figcaption className="p3d relative mt-6 flex items-center gap-4 border-t border-plum/10 pt-5">
                      <span aria-hidden className={`z2 grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-xl font-semibold text-white shadow-[0_6px_0_-1px_rgba(42,17,56,.25)] ${avatarColors[i % avatarColors.length]}`}>{t.name[0]}</span>
                      <span className="min-w-0 leading-tight">
                        <span className="block break-words font-display text-lg font-semibold text-plum">{t.name}</span>
                        <span className="mt-1 block text-xs text-slate-500">Google review &middot; {t.meta}</span>
                      </span>
                    </figcaption>

                    {/* side cards sink into the shade, the front card stays bright */}
                    <span aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl bg-plum" style={{ opacity: Math.min(a, 1) * 0.28 }} />
                  </figure>
                </div>
              );
            })}
          </div>
        </div>

        {/* floor shadow under the ring */}
        <div aria-hidden className="pointer-events-none mx-auto -mt-2 h-8 rounded-[50%] bg-plum/25 blur-xl" style={{ width: layout.cardW * 0.8 }} />
      </div>

      <div className="wrap relative">
        {/* controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-3 sm:gap-x-5">
          <button type="button" onClick={prev} aria-label="Previous review" className="btn-plum !h-11 !w-11 sm:!h-12 sm:!w-12 !rounded-full !p-0"><ArrowRightIcon className="h-5 w-5 rotate-180" /></button>

          <div className="flex items-center" role="group" aria-label="Choose a review">
            {testimonials.map((t, i) => (
              <button key={t.name} type="button" onClick={() => go(i)} aria-label={`Show review ${i + 1} of ${n}, ${t.name}`} aria-current={i === active} className="grid h-8 w-5 place-items-center sm:w-7">
                <span className={`block h-2.5 rounded-full shadow-[0_2px_0_rgba(42,17,56,.2)] transition-all duration-500 ${i === active ? "w-7 bg-rose" : "w-2.5 bg-plum/25"}`} />
              </button>
            ))}
          </div>

          <button type="button" onClick={next} aria-label="Next review" className="btn-plum !h-11 !w-11 sm:!h-12 sm:!w-12 !rounded-full !p-0"><ArrowRightIcon className="h-5 w-5" /></button>
          <button type="button" onClick={() => setUserPaused((p) => !p)} aria-label={userPaused ? "Start automatic rotation" : "Pause automatic rotation"} aria-pressed={userPaused} className="btn-outline !h-11 !w-11 sm:!h-12 sm:!w-12 !rounded-full !p-0">
            {userPaused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
          </button>
        </div>
        <p className="sr-only" aria-live="polite">Review {active + 1} of {n}</p>

        <div className="mt-10 text-center">
          <a href={clinic.mapLink} target="_blank" rel="noreferrer" className="btn-outline">See all reviews on Google</a>
        </div>
      </div>
    </section>
  );
}
