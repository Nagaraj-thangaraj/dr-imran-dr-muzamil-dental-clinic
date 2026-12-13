"use client";
import { useEffect, useRef, useState } from "react";
import { clinic, doctors, hours } from "@/lib/clinic";
import { PinIcon, PhoneIcon, ClockIcon, WhatsAppIcon } from "./Icons";

export default function Location() {
  const maps = clinic.mapLink;
  const [show, setShow] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // load the map only when the user scrolls close to it (keeps first load light)
  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id="contact" className="section bg-blush pt-0 md:pt-0">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[2rem] bg-plum text-white slab-dark md:grid-cols-2">
          <div className="min-w-0 space-y-6 break-words p-7 sm:p-10">
            <h2 className="font-display text-3xl font-semibold !text-white sm:text-4xl">Visit our clinic in Nowgam</h2>
            <p className="flex gap-3 text-plum-100"><PinIcon className="mt-1 h-5 w-5 shrink-0 text-petal" /><span>{clinic.address}</span></p>
            <p className="flex gap-3 text-plum-100"><ClockIcon className="mt-1 h-5 w-5 shrink-0 text-petal" /><span>{hours}</span></p>
            {doctors.filter((d) => d.call).map((d) => (
              <p key={d.id} className="flex flex-wrap gap-3 text-plum-100"><PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-petal" /><span>{d.name}: <a className="font-semibold text-white underline decoration-rose underline-offset-4" href={`tel:+91${d.call}`}>{d.call}</a>{d.wa && <> <WhatsAppIcon className="ml-1 inline h-4 w-4 -mt-0.5 text-[#25D366]" /></>}</span></p>
            ))}
            <a href={maps} target="_blank" rel="noreferrer" className="btn-gold">Get directions</a>
          </div>
          <div ref={box} className="min-h-[320px] bg-plum-800 md:h-full">
            {show ? <iframe title="Clinic map" className="h-[320px] w-full md:h-full md:min-h-[360px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={clinic.mapEmbed} />
              : <div className="grid h-[320px] place-items-center text-plum-200">Loading map…</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
