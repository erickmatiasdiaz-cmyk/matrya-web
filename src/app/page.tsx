import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import AutomationDemo from "@/components/AutomationDemo";
import Cases from "@/components/Cases";
import TimeSavingsCalculator from "@/components/TimeSavingsCalculator";
import ProcessSection from "@/components/ProcessSection";
import NosotrosSection from "@/components/NosotrosSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const initialInterest = firstParam(params.interes);
  const initialProjectReference = firstParam(params.referencia);
  const contactKey = `${initialInterest}|${initialProjectReference}`;

  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="min-h-screen pt-20 sm:pt-24 overflow-x-clip bg-white text-slate-900">
        <Hero />
        <ServicesSection />
        <AutomationDemo />
        <Cases />
        <TimeSavingsCalculator />
        <ProcessSection />
        <NosotrosSection />
        <FaqSection />
        <ContactSection key={contactKey} initialInterest={initialInterest} initialProjectReference={initialProjectReference} />
      </main>
      <Footer />
    </>
  );
}
