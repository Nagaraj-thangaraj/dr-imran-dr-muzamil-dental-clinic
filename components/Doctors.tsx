import { doctors, wa } from "@/lib/clinic";
import Image from "next/image";
import Tilt from "./Tilt";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

const initials = (n: string) => n.replace("Dr. ", "").split(" ").slice(0, 2).map((w) => w[0]).join("");

export default function Doctors() {
  return (
    <section id="doctors" className="section overflow-hidden bg-blush">
      <div className="wrap">
        <div className="grid items-end gap-4 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <h2 className="h2">Meet your doctors</h2>
          <p className="text-lg leading-relaxed">Three specialists, each trained in a different part of your smile.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d) => (
            <Tilt key={d.id} max={6} radius="1.5rem">
            <article className="p3d flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-plum/10 slab sm:p-8">
              <div className="flex items-center gap-4">
                <span className="z3 relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-plum font-display text-xl font-semibold text-petal shadow-[0_8px_0_-2px_#12061B]">
                  {d.photo ? <Image src={d.photo} alt={d.name} fill sizes="64px" className="object-cover object-[50%_18%]" loading="lazy" /> : initials(d.name)}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold leading-tight text-plum">{d.name}</h3>
                  <p className="mt-1 text-sm font-medium text-orchid">{d.title}</p>
                </div>
              </div>
              <ul className="mt-6 flex-1 space-y-3 border-t border-plum/10 pt-5 text-sm leading-relaxed">
                {d.quals.map((q) => <li key={q} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" /><span>{q}</span></li>)}
              </ul>
              {d.call && (
                <div className="z2 mt-7 flex flex-wrap gap-3">
                  <a href={`tel:+91${d.call}`} className="btn-plum !py-2.5 text-sm"><PhoneIcon className="h-4 w-4" /> Call</a>
                  {d.wa && <a href={wa(d.wa)} target="_blank" rel="noreferrer" className="btn-wa !py-2.5 text-sm"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>}
                </div>
              )}
            </article>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
