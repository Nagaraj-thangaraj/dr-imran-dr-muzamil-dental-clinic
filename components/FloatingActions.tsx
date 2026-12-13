"use client";
import { useAppDispatch } from "@/store/hooks";
import { openAppointment } from "@/store/uiSlice";
import { clinic, wa } from "@/lib/clinic";
import { CalendarIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

// Mobile: bottom action bar. Desktop: two round buttons bottom-right.
export default function FloatingActions() {
  const dispatch = useAppDispatch();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 animate-fadeIn md:inset-x-auto md:bottom-6 md:right-6">
      <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-1.5 min-[360px]:gap-2 border-t border-plum/10 bg-white p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] md:flex md:flex-col md:border-0 md:bg-transparent md:p-0">
        <a href={wa(clinic.mainPhone)} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_0_0_#168A43,0_18px_26px_-10px_rgba(0,0,0,.45)] transition hover:-translate-y-1 active:translate-y-1 md:grid"><WhatsAppIcon className="h-7 w-7" /></a>
        <a href={`tel:+91${clinic.mainPhone}`} aria-label="Call us" className="hidden h-14 w-14 place-items-center rounded-full bg-rose text-white shadow-[0_6px_0_0_#9C1642,0_18px_26px_-10px_rgba(0,0,0,.45)] ring-2 ring-white/60 transition hover:-translate-y-1 hover:bg-rose-deep active:translate-y-1 md:grid"><PhoneIcon className="h-6 w-6" /></a>
        <button onClick={() => dispatch(openAppointment())} className="btn-gold !gap-1.5 !rounded-xl !px-2 !py-3 md:hidden"><CalendarIcon className="h-5 w-5" /> Book</button>
        <a href={`tel:+91${clinic.mainPhone}`} className="btn-plum !gap-1.5 !rounded-xl !px-2 !py-3 md:hidden"><PhoneIcon className="h-5 w-5" /> Call</a>
        <a href={wa(clinic.mainPhone)} target="_blank" rel="noreferrer" className="btn-wa !gap-1.5 !rounded-xl !px-2 !py-3 md:hidden"><WhatsAppIcon className="h-5 w-5" /> Chat</a>
      </div>
    </div>
  );
}
