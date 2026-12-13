"use client";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleMenu, closeMenu, openAppointment } from "@/store/uiSlice";
import { clinic } from "@/lib/clinic";
import { ToothIcon, PhoneIcon, CloseIcon, MenuIcon } from "./Icons";

const links = [["Treatments", "#services"], ["Why us", "#why"], ["First visit", "#first-visit"], ["Doctors", "#doctors"], ["Testimonials", "#testimonials"], ["FAQs", "#faqs"], ["Find us", "#contact"]];

export default function Navbar() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.ui.menuOpen);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const solid = scrolled || open;
  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition duration-300 ${solid ? "bg-white/95 shadow-[0_1px_0_rgba(42,17,56,.08)]" : "bg-transparent"}`}>
      <nav className="mx-auto flex h-[72px] w-full max-w-7xl px-5 items-center justify-between gap-3 xl:gap-4">
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose text-white shadow-[0_4px_0_0_#9C1642]"><ToothIcon className="h-6 w-6" /></span>
          <span className={`min-w-0 leading-tight ${solid ? "text-plum" : "text-white"}`}>
            <span className="block truncate font-display text-[15px] font-semibold sm:text-base">Dr. Imran&apos;s &amp; Dr. Muzamil&apos;s</span>
            <span className={`block truncate text-[11px] ${solid ? "text-slate-500" : "text-plum-200"}`}>Implant &amp; Maxillofacial Surgery Centre</span>
          </span>
        </a>
        <ul className={`hidden xl:flex items-center gap-0.5 whitespace-nowrap text-sm font-medium 2xl:gap-1 2xl:text-[15px] ${solid ? "text-plum" : "text-white"}`}>
          {links.map(([l, h]) => <li key={h}><a className="block rounded-full px-2.5 py-2 transition hover:bg-rose/20 2xl:px-4" href={h}>{l}</a></li>)}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <a href={`tel:+91${clinic.mainPhone}`} aria-label="Call the clinic" className={`hidden sm:grid xl:hidden 2xl:grid h-11 w-11 place-items-center rounded-full border transition ${solid ? "border-plum/15 text-plum hover:bg-plum hover:text-white" : "border-white/30 text-white hover:bg-white hover:text-plum"}`}><PhoneIcon className="h-5 w-5" /></a>
          <button onClick={() => dispatch(openAppointment())} className="btn-gold !px-5 !py-2.5 hidden whitespace-nowrap sm:inline-flex">Book appointment</button>
          <button className={`xl:hidden grid h-11 w-11 place-items-center rounded-full ${solid ? "bg-plum text-white" : "bg-white/15 text-white"}`} onClick={() => dispatch(toggleMenu())} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="xl:hidden border-t border-plum/10 bg-white animate-fadeIn">
          <ul className="wrap max-h-[calc(100vh-72px)] overflow-y-auto py-3">
            {links.map(([l, h]) => <li key={h}><a className="block border-b border-plum/5 py-4 font-display text-xl font-medium text-plum" onClick={() => dispatch(closeMenu())} href={h}>{l}</a></li>)}
            <li className="py-5"><button onClick={() => dispatch(openAppointment())} className="btn-gold w-full">Book appointment</button></li>
          </ul>
        </div>
      )}
    </header>
  );
}
