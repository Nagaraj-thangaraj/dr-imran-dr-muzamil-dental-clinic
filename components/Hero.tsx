// "use client";
// import Image from "next/image";
// import { useAppDispatch } from "@/store/hooks";
// import { openAppointment } from "@/store/uiSlice";
// import { clinic, hours } from "@/lib/clinic";
// import Tilt from "./Tilt";
// import { ArrowRightIcon, PhoneIcon, ClockIcon, WalletIcon, StethoscopeIcon, PinIcon } from "./Icons";

// const facts = [
//   [ClockIcon, "Clinic hours", hours],
//   [WalletIcon, "Consultation", "Rs 200, X-ray Rs 100"],
//   [StethoscopeIcon, "Specialists", "Surgery, braces, root canal"],
//   [PinIcon, "Find us", "Brakpora, on NH-244"],
// ] as const;

// export default function Hero() {
//   const dispatch = useAppDispatch();
//   return (
//     <>
//       <section id="home" className="relative overflow-hidden bg-plum text-white rounded-b-[2.5rem] md:rounded-b-[4rem] pt-28 md:pt-32 pb-24 md:pb-32">
//         <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_40%,rgba(162,75,214,.45),transparent_70%),radial-gradient(40%_40%_at_0%_100%,rgba(229,51,107,.2),transparent_70%)]" />
//         <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
//           <div>
//             <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] sm:text-sm font-medium text-plum-100 ring-1 ring-white/15">
//               <span className="h-2 w-2 rounded-full bg-rose" /> Ortho,Implant &amp; Maxillofacial Surgery, Bulbul Nowgam
//             </p>
//             <h1 className="mt-6 font-display text-[clamp(2rem,9.2vw,2.8rem)] sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.02] tracking-tight text-white">
//               Healthy teeth.<br />A smile you are proud to show.
//             </h1>
//             <p className="mt-6 max-w-lg text-lg leading-relaxed text-plum-200">
//               Painless, modern dental care from three specialist doctors. Tell us what is bothering you and we will explain every option before we start.
//             </p>
//             <div className="mt-9 flex flex-col gap-4 min-[420px]:flex-row min-[420px]:flex-wrap">
//               <button onClick={() => dispatch(openAppointment())} className="btn-gold">Book appointment <ArrowRightIcon className="h-5 w-5" /></button>
//               <a href={`tel:+91${clinic.mainPhone}`} className="btn-ghost"><PhoneIcon className="h-5 w-5" /> Call {clinic.mainPhone}</a>
//             </div>
//           </div>

//           {/* 3D portrait: glow at the back, outline floating behind, photo in the middle, doctor card in front */}
//           <div className="relative mx-auto w-full max-w-[340px] px-3 [perspective:1100px] sm:px-0">
//            <div className="animate-float">
//             <Tilt max={9} glare={false} radius="0" perspective={1100} innerClassName="relative !h-auto">
//             <div className="p3d relative">
//               <div aria-hidden className="absolute -inset-6 rounded-full bg-orchid/30 blur-3xl [transform:translateZ(-90px)]" />
//               <div aria-hidden className="zb2 absolute -inset-3 rounded-t-[999px] rounded-b-[2.75rem] border-2 border-petal/50" />
//               <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-plum-800 shadow-[0_40px_70px_-30px_rgba(0,0,0,.7)]">
//                 <Image src="/dr-muzamil-2.jpg" alt="Dr. Muzamil in clinic scrubs" fill priority sizes="(min-width:768px) 340px, 90vw" className="object-cover object-[50%_55%]" />
//                 <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-plum/80 to-transparent" />
//               </div>
//             </div>

//             <div className="z4 relative z-10 -mt-9 rounded-3xl bg-white p-4 text-plum shadow-[0_24px_50px_-18px_rgba(0,0,0,.55)] sm:-mx-6">
//               <div className="flex items-center gap-3">
//                 <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-rose to-orchid text-white">
//                   <StethoscopeIcon className="h-5 w-5" />
//                 </span>
//                 <div>
//                   <p className="font-display text-lg font-semibold leading-tight">Dr. Muzamil Yousuf Dar</p>
//                   <p className="text-sm font-medium leading-snug text-orchid">FDS Orthodontics &amp; Dentofacial Orthopaedics</p>
//                 </div>
//               </div>
//               <div className="mt-3 border-t border-plum/10 pt-2.5">
//                 <p className="text-sm text-slate-600">BDS RUHS , FDS Endodontics , FDS Orthodontics and Dentofacial Orthopaedics ,</p>
//                 <p className="text-sm text-slate-600">Saveetha Dental College, Chennai .</p>
//                 <p className="mt-1.5 inline-block rounded-full bg-blush px-3 py-1 text-sm font-semibold text-rose-deep">NIRF No. 1 dental college in India</p>
//               </div>
//             </div>
//             </Tilt>
//            </div>
//           </div>
//         </div>
//       </section>

//       <div className="wrap relative z-10 -mt-14">
//         <ul className="grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-3xl bg-white slab ring-1 ring-plum/5">
//           {facts.map(([Icon, k, v], i) => (
//             <li key={k} className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:p-6 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""} border-plum/10`}>
//               <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blush text-orchid shadow-[0_4px_0_-1px_rgba(142,59,196,.25)]"><Icon className="h-5 w-5" /></span>
//               <span className="min-w-0"><span className="block text-sm text-slate-500">{k}</span><span className="block font-display text-[15px] font-semibold leading-snug text-plum">{v}</span></span>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </>
//   );
// }

"use client";
import Image from "next/image";
import { useAppDispatch } from "@/store/hooks";
import { openAppointment } from "@/store/uiSlice";
import { clinic, hours } from "@/lib/clinic";
import Tilt from "./Tilt";
import { ArrowRightIcon, PhoneIcon, ClockIcon, WalletIcon, StethoscopeIcon, PinIcon } from "./Icons";

const facts = [
  [ClockIcon, "Clinic hours", hours],
  [WalletIcon, "Consultation", "Rs 200, X-ray Rs 100"],
  [StethoscopeIcon, "Specialists", "Surgery, braces, root canal"],
  [PinIcon, "Find us", "Brakpora, on NH-244"],
] as const;

const heroDoctors = [
  {
    name: "Dr. Imran",
    title: "Oral & Maxillofacial Surgeon",
    photo: "/Dr_Imran.jpeg",
    alt: "Dr. Imran in clinic scrubs",
    position: "object-[50%_20%]",
    order: "lg:order-1",
    details: ["BDS, MDS (OMFS), FDS in Cleft Lip/Palate and Facial Aesthetic Surgery ,", "Experienced Hair Transplant Surgeon ."],
    badge: "University of Kashmir Gold Medalist",
  },
  {
    name: "Dr. Muzamil Yousuf Dar",
    title: "FDS Orthodontics & Dentofacial Orthopaedics",
    photo: "/dr-muzamil-2.jpg",
    alt: "Dr. Muzamil in clinic scrubs",
    position: "object-[50%_55%]",
    order: "lg:order-3",
    details: ["BDS RUHS , FDS Endodontics , FDS Orthodontics and Dentofacial Orthopaedics ,", "Saveetha Dental College, Chennai ."],
    badge: "NIRF No. 1 dental college in India",
  },
];

/* 3D portrait: glow at the back, outline floating behind, photo in the middle, doctor card in front */
function DoctorPortrait({ name, title, photo, alt, position, order, details, badge }: (typeof heroDoctors)[number]) {
  return (
    <div className={`relative mx-auto w-full min-w-0 max-w-[340px] self-stretch [perspective:1100px] ${order}`}>
      <div className="h-full animate-float">
        <Tilt max={9} glare={false} radius="0" perspective={1100} className="h-full" innerClassName="relative flex flex-col">
          <div className="p3d relative mx-4">
            <div aria-hidden className="absolute -inset-6 rounded-full bg-orchid/30 blur-3xl [transform:translateZ(-90px)]" />
            <div aria-hidden className="zb2 absolute -inset-3 rounded-t-[999px] rounded-b-[2.75rem] border-2 border-petal/50" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-plum-800 shadow-[0_40px_70px_-30px_rgba(0,0,0,.7)]">
              <Image src={photo} alt={alt} fill priority sizes="(min-width:1024px) 320px, (min-width:640px) 310px, 90vw" className={`object-cover ${position}`} />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-plum/80 to-transparent" />
            </div>
          </div>

          <div className="z4 relative z-10 -mt-9 flex-1 rounded-3xl bg-white p-4 text-left text-plum shadow-[0_24px_50px_-18px_rgba(0,0,0,.55)]">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-rose to-orchid text-white">
                <StethoscopeIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold leading-tight">{name}</p>
                <p className="text-sm font-medium leading-snug text-orchid">{title}</p>
              </div>
            </div>
            <div className="mt-3 border-t border-plum/10 pt-2.5">
              {details.map((line) => <p key={line} className="text-sm text-slate-600">{line}</p>)}
              <p className="mt-1.5 inline-block rounded-2xl bg-blush px-3 py-1 text-sm font-semibold text-rose-deep">{badge}</p>
            </div>
          </div>
        </Tilt>
      </div>
    </div>
  );
}

export default function Hero() {
  const dispatch = useAppDispatch();
  return (
    <>
      <section id="home" className="relative overflow-hidden bg-plum text-white rounded-b-[2.5rem] md:rounded-b-[4rem] pt-28 md:pt-32 pb-24 md:pb-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_40%,rgba(162,75,214,.45),transparent_70%),radial-gradient(40%_40%_at_0%_100%,rgba(229,51,107,.2),transparent_70%)]" />
        <div className="wrap relative grid max-w-[74rem] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-8 xl:gap-10">
          <div className="min-w-0 lg:order-2 lg:text-center">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] sm:text-sm font-medium text-plum-100 ring-1 ring-white/15">
              <span className="h-2 w-2 rounded-full bg-rose" /> Ortho,Implant &amp; Maxillofacial Surgery, Bulbul Nowgam
            </p>
            <h1 className="mt-6 font-display text-[clamp(2rem,9.2vw,2.8rem)] sm:text-5xl lg:text-[2.6rem] xl:text-[3.4rem] [text-wrap:balance] font-semibold leading-[1.02] tracking-tight text-white">
              Healthy teeth.<br />A smile you are proud to show.
            </h1>
            <p className="mt-6 max-w-lg lg:mx-auto text-lg leading-relaxed text-plum-200">
              Painless, modern dental care from three specialist doctors. Tell us what is bothering you and we will explain every option before we start.
            </p>
            <div className="mt-9 flex flex-col gap-4 min-[420px]:flex-row min-[420px]:flex-wrap lg:justify-center">
              <button onClick={() => dispatch(openAppointment())} className="btn-gold">Book appointment <ArrowRightIcon className="h-5 w-5" /></button>
              <a href={`tel:+91${clinic.mainPhone}`} className="btn-ghost"><PhoneIcon className="h-5 w-5" /> Call {clinic.mainPhone}</a>
            </div>
          </div>

          {/* Mobile: two doctors below the text. Desktop (lg): Imran on the left, Muzamil on the right */}
          <div className="grid auto-rows-fr gap-12 sm:grid-cols-2 sm:gap-8 lg:contents">
            {heroDoctors.map((d) => (
              <DoctorPortrait key={d.name} {...d} />
            ))}
          </div>
        </div>
      </section>

      <div className="wrap relative z-10 -mt-14">
        <ul className="grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-3xl bg-white slab ring-1 ring-plum/5">
          {facts.map(([Icon, k, v], i) => (
            <li key={k} className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:p-6 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""} border-plum/10`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blush text-orchid shadow-[0_4px_0_-1px_rgba(142,59,196,.25)]"><Icon className="h-5 w-5" /></span>
              <span className="min-w-0"><span className="block text-sm text-slate-500">{k}</span><span className="block font-display text-[15px] font-semibold leading-snug text-plum">{v}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}