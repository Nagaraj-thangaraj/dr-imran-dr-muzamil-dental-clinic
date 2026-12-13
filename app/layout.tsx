import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Providers from "@/store/Providers";

const sans = Figtree({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: "Dr. Imran's & Dr. Muzamil's Implant and Maxillofacial Surgery Centre",
  description: "Painless, modern dental and maxillofacial care in Brakpora, Nowgam. Implants, root canal, braces, aligners and more.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#2A1138" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
