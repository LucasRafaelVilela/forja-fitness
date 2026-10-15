import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { IdentityStrip } from "./components/IdentityStrip";
import { Modalities } from "./components/Modalities";
import { Features } from "./components/Features";
import { Plans } from "./components/Plans";
import { Gallery } from "./components/Gallery";
import { FinalCta } from "./components/FinalCta";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <a
        href="#modalidades"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main>
        <Hero />
        <IdentityStrip />
        <Modalities />
        <Features />
        <Plans />
        <Gallery />
        <FinalCta />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
