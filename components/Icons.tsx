import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

// Stroke icons (24px grid, Lucide-style). Size follows font-size (1em) unless a w-/h- class is passed.
const Stroke = ({ children, ...p }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={1.8}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{children}</svg>
);
const Fill = ({ children, ...p }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" {...p}>{children}</svg>
);

export const ToothIcon = (p: P) => (
  <Stroke {...p}>
    <path d="M7.2 3C4.6 3 3 5.1 3 7.6c0 2 .8 3.4 1.4 5.2.7 2 .8 4.4 1.5 6.4.4 1.1 1.1 1.8 2 1.8 1.3 0 1.7-1.2 2.1-3 .2-1 .5-2.1 1-2.1s.8 1.1 1 2.1c.4 1.8.8 3 2.1 3 .9 0 1.6-.7 2-1.8.7-2 .8-4.4 1.5-6.4.6-1.8 1.4-3.2 1.4-5.2C21 5.1 19.4 3 16.8 3c-1.7 0-2.7.7-3.7 1.1-.7.3-1.5.3-2.2 0C9.9 3.7 8.9 3 7.2 3Z" />
  </Stroke>
);
export const PhoneIcon = (p: P) => (
  <Stroke {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></Stroke>
);
export const CalendarIcon = (p: P) => (
  <Stroke {...p}><rect x="3" y="4" width="18" height="18" rx="3" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="m9 16 2 2 4-4" /></Stroke>
);
export const PinIcon = (p: P) => (
  <Stroke {...p}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></Stroke>
);
export const MenuIcon = (p: P) => (<Stroke {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Stroke>);
export const CloseIcon = (p: P) => (<Stroke {...p}><path d="M18 6 6 18M6 6l12 12" /></Stroke>);
export const ArrowRightIcon = (p: P) => (<Stroke {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Stroke>);
export const ChevronDownIcon = (p: P) => (<Stroke {...p}><path d="m6 9 6 6 6-6" /></Stroke>);
export const ChevronUpIcon = (p: P) => (<Stroke {...p}><path d="m18 15-6-6-6 6" /></Stroke>);
export const CheckIcon = (p: P) => (<Stroke strokeWidth={2.5} {...p}><path d="M20 6 9 17l-5-5" /></Stroke>);
export const CheckCircleIcon = (p: P) => (<Stroke {...p}><circle cx="12" cy="12" r="10" /><path d="m8 12.5 3 3 5-6" /></Stroke>);
export const SmileIcon = (p: P) => (<Stroke {...p}><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></Stroke>);
export const StethoscopeIcon = (p: P) => (
  <Stroke {...p}><path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path d="M8 15a6 6 0 0 0 12 0v-3" /><circle cx="20" cy="10" r="2" /></Stroke>
);
export const SparkIcon = (p: P) => (<Fill {...p}><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" /></Fill>);
export const StarIcon = (p: P) => (<Fill {...p}><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></Fill>);

// Official WhatsApp glyph (Simple Icons). Use text-[#25D366] or white on green.
export const WhatsAppIcon = (p: P) => (
  <Fill {...p}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.709.3 1.262.489 1.694.625.712.227 1.36.195 1.871.12.571-.09 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.41-.074-.12-.272-.195-.57-.345m-5.446 7.443h-.016a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </Fill>
);
export const ClockIcon = (p: P) => (<Stroke {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></Stroke>);
export const WalletIcon = (p: P) => (<Stroke {...p}><path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5" /><path d="M16 14h.01" /></Stroke>);
export const PauseIcon = (p: P) => (<Fill {...p}><rect x="6" y="4" width="4" height="16" rx="1.2" /><rect x="14" y="4" width="4" height="16" rx="1.2" /></Fill>);
export const PlayIcon = (p: P) => (<Fill {...p}><path d="M8 4.8v14.4a1 1 0 0 0 1.52.85l11.6-7.2a1 1 0 0 0 0-1.7L9.52 3.95A1 1 0 0 0 8 4.8z" /></Fill>);
