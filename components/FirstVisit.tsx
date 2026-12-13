"use client";
import Image from "next/image";
import { firstVisitSteps } from "@/lib/clinic";
import { useAppDispatch } from "@/store/hooks";
import { openAppointment } from "@/store/uiSlice";
import Tilt from "./Tilt";
import { ArrowRightIcon } from "./Icons";

export default function FirstVisit() {
  const dispatch = useAppDispatch();
  return (
    <section id="first-visit" className="section bg-white">
      <div className="wrap">
        <div className="grid items-end gap-4 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <h2 className="h2">What happens at your first visit</h2>
          <p className="text-lg leading-relaxed">If it has been a while since you last saw a dentist, here is how your first appointment runs.</p>
        </div>
        <ol className="relative mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          <div aria-hidden className="absolute left-[10%] right-[10%] top-[calc(9rem+1.75rem)] hidden border-t-2 border-dashed border-plum/15 lg:block" />
          {firstVisitSteps.map((s, i) => (
            <li key={s.title} className="relative">
              <Tilt max={9} glare={false} radius="1.5rem" perspective={800}>
                <div className="p3d flex flex-col items-center text-center">
                  <div className="z3 grid h-36 place-items-center drop-shadow-[0_18px_14px_rgba(42,17,56,.22)]"><Image src={s.img} alt="" width={280} height={240} sizes="144px" loading="lazy" className="h-36 w-auto object-contain" /></div>
                  <span className="z4 relative z-10 mt-3 grid h-14 w-14 place-items-center rounded-full bg-plum font-display text-lg font-semibold text-petal ring-8 ring-white shadow-[0_8px_0_-2px_#12061B]">{i + 1}</span>
                  <h3 className="z1 mt-4 font-display text-lg font-semibold text-plum">{s.title}</h3>
                  <p className="mt-2 max-w-[240px] text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Tilt>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center"><button onClick={() => dispatch(openAppointment())} className="btn-plum">Book your first visit <ArrowRightIcon className="h-5 w-5" /></button></div>
      </div>
    </section>
  );
}
