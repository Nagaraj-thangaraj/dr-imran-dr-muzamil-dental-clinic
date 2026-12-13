"use client";
import Image from "next/image";
import { useAppDispatch } from "@/store/hooks";
import { openAppointment } from "@/store/uiSlice";
import Tilt from "./Tilt";
import { ArrowRightIcon } from "./Icons";

const points = [
  ["Plan before the drill", "Your dentist explains the diagnosis, options and what to expect before anything starts."],
  ["Implants and maxillofacial surgery", "Dental implants, cleft lip/palate and facial aesthetic surgery under one roof."],
  ["Specialist doctors", "Maxillofacial surgery, orthodontics, root canal treatment and cosmetic dentistry."],
  ["Braces for every age", "Orthodontics and dentofacial orthopedics for children and adults."],
  ["Hair transplant", "Natural looking hair restoration by an experienced transplant surgeon."],
  ["Easy to reach", "Iqbal Chowk, Brakpora, Bull Bull Nowgam, right on NH-244."],
];

export default function WhyUs() {
  const dispatch = useAppDispatch();
  return (
    <section id="why" className="section relative overflow-hidden bg-plum text-white">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-orchid/30 blur-2xl" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div className="relative mx-auto w-full max-w-[420px]">
          <Tilt max={10} radius="2.5rem" perspective={900} innerClassName="relative !h-auto">
            <div className="zb1 aspect-square rounded-[2.5rem] bg-gradient-to-br from-plum-700 to-plum-800 ring-1 ring-white/10 shadow-[0_40px_60px_-30px_rgba(0,0,0,.7)]" />
            {/* the tooth floats well in front of its panel */}
            <div className="p3d absolute left-1/2 top-1/2 w-[125%] -translate-x-1/2 -translate-y-1/2">
              <div className="z4">
                <div className="animate-float">
                  <Image src="/why-tooth.webp" alt="Tooth model with dental mirror" width={720} height={540} sizes="(min-width:1024px) 520px, 90vw" loading="lazy" className="h-auto w-full max-w-none drop-shadow-[0_30px_30px_rgba(0,0,0,.45)]" />
                </div>
              </div>
            </div>
          </Tilt>
        </div>
        <div>
          <h2 className="h2 !text-white">Why patients choose us</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {points.map(([t, d]) => (
              <Tilt key={t} max={6} radius="1rem" glare>
                <div className="p3d h-full rounded-2xl bg-white/[.06] p-5 ring-1 ring-white/10 slab-dark">
                  <h3 className="z1 font-display text-lg font-semibold !text-petal">{t}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-plum-200">{d}</p>
                </div>
              </Tilt>
            ))}
          </div>
          <button onClick={() => dispatch(openAppointment())} className="btn-gold mt-10">Book an appointment <ArrowRightIcon className="h-5 w-5" /></button>
        </div>
      </div>
    </section>
  );
}
