import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Solutions from "@/components/Solutions";
import Industries from "@/components/Industries";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#03070f] text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Solutions />
      <Industries />
      <CTA />
      <Footer />
    </main>
  );
}
