import { clinic, doctors } from "@/lib/clinic";
import { ToothIcon } from "./Icons";

const links = [["Treatments", "#services"], ["Why us", "#why"], ["First visit", "#first-visit"], ["Doctors", "#doctors"], ["Testimonials", "#testimonials"], ["FAQs", "#faqs"], ["Find us", "#contact"]];

export default function Footer() {
  return (
    <footer className="bg-plum-900 text-plum-200">
      <div className="wrap grid gap-10 break-words py-14 text-sm sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-3 font-display text-xl font-semibold text-white"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose text-white shadow-[0_4px_0_0_#9C1642]"><ToothIcon className="h-6 w-6" /></span>{clinic.name}</p>
          <p className="mt-2">{clinic.tagline}</p>
          <p className="mt-4 max-w-sm leading-relaxed">{clinic.address}</p>
        </div>
        <div>
          <p className="font-display font-semibold text-white">Explore</p>
          <ul className="mt-4 space-y-2.5">{links.map(([l, h]) => <li key={h}><a className="transition hover:text-petal" href={h}>{l}</a></li>)}</ul>
        </div>
        <div>
          <p className="font-display font-semibold text-white">Call us</p>
          <ul className="mt-4 space-y-2.5">{doctors.filter((d) => d.call).map((d) => <li key={d.id}>{d.name}<br /><a className="font-semibold text-white hover:text-petal" href={`tel:+91${d.call}`}>{d.call}</a></li>)}</ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} {clinic.name}. All rights reserved.</p>
    </footer>
  );
}
