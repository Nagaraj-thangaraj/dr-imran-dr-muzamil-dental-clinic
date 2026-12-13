"use client";
import Image from "next/image";
import { services, moreServices } from "@/lib/clinic";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleServices, openAppointment } from "@/store/uiSlice";
import Tilt from "./Tilt";
import { ChevronUpIcon, ChevronDownIcon, ArrowRightIcon } from "./Icons";

type S = { img?: string; title: string; desc: string };
const Card = ({ s }: { s: S }) => {
  const dispatch = useAppDispatch();
  return (
    <Tilt className="h-full" max={7} radius="1rem">
    <button onClick={() => dispatch(openAppointment(s.title))} className="p3d group flex h-full w-full items-center gap-4 rounded-2xl bg-white p-4 text-left ring-1 ring-plum/10 slab transition-shadow duration-300 hover:ring-orchid/50">
      <span className="z2 grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-tile shadow-[0_8px_14px_-6px_rgba(42,17,56,.3)] sm:h-28 sm:w-28">
        {s.img && <Image src={s.img} alt="" width={120} height={112} sizes="112px" loading="lazy" className="h-full w-full object-contain" />}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-lg font-semibold leading-snug text-plum">{s.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-slate-600">{s.desc}</span>
        <span className="z1 mt-2 inline-flex items-center gap-1 text-sm font-semibold text-orchid">Book this <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" /></span>
      </span>
    </button>
    </Tilt>
  );
};

export default function Services() {
  const dispatch = useAppDispatch();
  const showAll = useAppSelector((s) => s.ui.showAllServices);
  return (
    <section id="services" className="section overflow-hidden bg-blush">
      <div className="wrap">
        <div className="grid items-end gap-4 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <h2 className="h2">Every treatment you may need, under one roof</h2>
          <p className="text-lg leading-relaxed">From a simple clean-up to implants and facial surgery. Pick a treatment to book it in one tap.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(showAll ? [...services, ...moreServices] : services).map((s) => <Card key={s.title} s={s} />)}
        </div>
        <div className="mt-10 text-center">
          <button onClick={() => dispatch(toggleServices())} className="btn-plum">
            {showAll ? <>Show fewer treatments <ChevronUpIcon className="h-5 w-5" /></> : <>View all {services.length + moreServices.length} treatments <ChevronDownIcon className="h-5 w-5" /></>}
          </button>
        </div>
      </div>
    </section>
  );
}
