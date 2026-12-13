"use client";
import { useEffect, useRef, useState } from "react";
import { faqs, clinic } from "@/lib/clinic";
import { PhoneIcon } from "./Icons";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLElement>(null);

  // reveal the section once, when it scrolls into view (single observer, no scroll listener)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const r = (d: number) => ({ className: `reveal ${seen ? "in" : ""}`, style: { "--d": `${d}ms` } as React.CSSProperties });

  return (
    <section ref={root} id="faqs" className="section relative overflow-hidden bg-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-petal/30 blur-3xl" />
      <div className="wrap relative grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 {...r(0)} className={`h2 ${r(0).className}`}>Questions patients ask us</h2>
          <p {...r(120)} className={`mt-4 text-lg leading-relaxed ${r(120).className}`}>Cannot find your answer? Call us and we will help.</p>
          <a {...r(240)} href={`tel:+91${clinic.mainPhone}`} className={`btn-outline mt-6 ${r(240).className}`}><PhoneIcon className="h-5 w-5" /> {clinic.mainPhone}</a>
          <span aria-hidden className="pointer-events-none mt-10 hidden select-none font-display text-[10rem] leading-none text-petal/70 lg:block lg:animate-float">?</span>
        </div>

        <div className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} {...r(150 + i * 90)} className={`${r(0).className} relative overflow-hidden rounded-2xl bg-white ring-1 slab transition-[box-shadow,transform] duration-500 ${isOpen ? "-translate-y-0.5 ring-orchid/30" : "ring-plum/10 hover:ring-orchid/30"}`}>
                <span aria-hidden className={`absolute bottom-4 left-0 top-4 w-1 origin-center rounded-r bg-rose transition-transform duration-500 ${isOpen ? "scale-y-100" : "scale-y-0"}`} />
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-base font-semibold text-plum sm:px-6 sm:text-lg"
                  >
                    <span className="min-w-0 break-words">{f.q}</span>
                    <span className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full shadow-[0_4px_0_-1px_rgba(42,17,56,.2)] transition-all duration-500 ${isOpen ? "rotate-[135deg] bg-rose text-white" : "bg-blush text-plum"}`}>
                      <span className="absolute h-0.5 w-3.5 rounded bg-current" />
                      <span className="absolute h-0.5 w-3.5 rotate-90 rounded bg-current" />
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className={`max-w-2xl px-5 pb-6 leading-relaxed transition-all duration-500 sm:px-6 ${isOpen ? "translate-y-0 opacity-100 delay-100" : "-translate-y-2 opacity-0"}`}>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
