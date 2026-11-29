import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import LoanJourneyFlow from "@/components/LoanJourneyFlow";
import Solutions from "@/components/Solutions";
import Journey from "@/components/Journey";
import Industries from "@/components/Industries";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <LoanJourneyFlow />
      <Solutions />
      <Journey />
      <Industries />
      <CTA />
      <Footer />
    </main>
  );
}
