import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CtaBanner } from "@/components/CtaBanner";
import { Events } from "@/components/Events";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ScrollEffects } from "@/components/ScrollEffects";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Team } from "@/components/Team";
import { Ticker } from "@/components/Ticker";
import { Toast } from "@/components/Toast";
import { WHATSAPP_URL } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Toast />
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <Team />
      <Services />
      <CtaBanner />
      <Stats />
      <Events />
      <Contact />
      <Footer />
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="whatsapp-btn" aria-label="Chat on WhatsApp">💬</a>
      <ScrollEffects />
    </>
  );
}
