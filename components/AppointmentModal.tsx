"use client";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addAppointment, resetSuccess } from "@/store/appointmentSlice";
import { closeAppointment } from "@/store/uiSlice";
import { clinic, doctors, allServices as services, wa } from "@/lib/clinic";
import { CloseIcon, WhatsAppIcon, CheckCircleIcon } from "./Icons";

const empty = { name: "", phone: "", doctor: doctors[0].name, service: services[0].title, date: "", message: "" };
const input = "w-full rounded-xl border border-plum/15 bg-white px-4 py-3 text-[15px] text-plum placeholder:text-slate-400 transition focus:border-orchid focus:outline-none focus:ring-4 focus:ring-orchid/15";
const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (<label className="block"><span className="mb-1.5 block text-sm font-semibold text-plum">{label}</span>{children}</label>);

export default function AppointmentModal() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.ui.appointmentOpen);
  const preset = useAppSelector((s) => s.ui.presetService);
  const success = useAppSelector((s) => s.appointment.success);
  const [form, setForm] = useState(empty);

  useEffect(() => { if (open && preset) setForm((f) => ({ ...f, service: preset })); }, [open, preset]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && dispatch(closeAppointment());
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open, dispatch]);
  if (!open) return null;

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(addAppointment(form));
    const doc = doctors.find((d) => d.name === form.doctor) ?? doctors[0];
    const text = `Hello ${form.doctor}, I'd like to book an appointment.\nName: ${form.name}\nPhone: ${form.phone}\nTreatment: ${form.service}\nDate: ${form.date}\n${form.message}`;
    window.open(wa(doc.wa ?? clinic.mainPhone, text), "_blank");
    setForm(empty);
    setTimeout(() => { dispatch(resetSuccess()); dispatch(closeAppointment()); }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-plum/80 animate-fadeIn [perspective:1400px] sm:place-items-center sm:p-4" onClick={() => dispatch(closeAppointment())}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Book an appointment" className="relative max-h-[94vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-[0_50px_80px_-30px_rgba(0,0,0,.7)] animate-flipIn [transform-origin:50%_100%] sm:rounded-3xl">
        <div className="bg-plum px-6 pb-6 pt-6 text-white sm:px-8">
          <button type="button" onClick={() => dispatch(closeAppointment())} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"><CloseIcon className="h-5 w-5" /></button>
          <h2 className="font-display text-2xl font-semibold !text-white">Book an appointment</h2>
          <p className="mt-1 text-sm text-plum-200">We confirm your slot on WhatsApp.</p>
        </div>
        <div className="space-y-4 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name"><input required autoComplete="name" className={input} placeholder="Full name" value={form.name} onChange={set("name")} /></Field>
            <Field label="Phone number"><input required type="tel" autoComplete="tel" className={input} placeholder="10-digit number" value={form.phone} onChange={set("phone")} /></Field>
          </div>
          <Field label="Doctor"><select className={input} value={form.doctor} onChange={set("doctor")}>{doctors.map((d) => <option key={d.id}>{d.name}</option>)}</select></Field>
          <Field label="Treatment"><select className={input} value={form.service} onChange={set("service")}>{services.map((s) => <option key={s.title}>{s.title}</option>)}</select></Field>
          <Field label="Preferred date"><input required type="date" className={input} value={form.date} onChange={set("date")} /></Field>
          <Field label="Message (optional)"><textarea rows={2} className={input} placeholder="Tell us what is bothering you" value={form.message} onChange={set("message")} /></Field>
          <button className="btn-wa w-full"><WhatsAppIcon className="h-5 w-5" /> Confirm on WhatsApp</button>
          {success && <p className="flex items-center justify-center gap-2 text-center font-semibold text-emerald-600"><CheckCircleIcon className="h-5 w-5" /> Opening WhatsApp with your request</p>}
        </div>
      </form>
    </div>
  );
}
