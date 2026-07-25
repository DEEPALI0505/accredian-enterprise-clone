import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogosStrip from "@/components/LogosStrip";
import Offerings from "@/components/Offerings";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LogosStrip />
      <Offerings />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
