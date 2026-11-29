import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Solutions from "@/components/Solutions";
import Journey from "@/components/Journey";
import Industries from "@/components/Industries";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#03070f] text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Solutions />
      <Journey />
      <Industries />
      <CTA />
      <Footer />
    </main>
  );
}
