import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollProgress from "@/components/ScrollProgress";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import FirstVisit from "@/components/FirstVisit";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Doctors from "@/components/Doctors";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import AppointmentModal from "@/components/AppointmentModal";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <FirstVisit />
      <Doctors />
      <Testimonials />
      <FAQ />
      <Location />
      <Footer />
      <FloatingActions />
      <AppointmentModal />
    </main>
  );
}
