import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { ScanPanel } from "@/components/sections/scan-panel";
import { Services } from "@/components/sections/services";
import { Industries } from "@/components/sections/industries";
import { Solutions } from "@/components/sections/solutions";
import { Products } from "@/components/sections/products";
import { Approach } from "@/components/sections/approach";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <ScanPanel />
        <Services />
        <Industries />
        <Solutions />
        <Products />
        <Approach />
        <CtaBand />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
