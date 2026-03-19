import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { BusinessOverview } from "@/components/sections/BusinessOverview";
import { StepGuide } from "@/components/sections/StepGuide";
import { RepresentativeMessage } from "@/components/sections/RepresentativeMessage";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BusinessOverview />
        <StepGuide />
        <RepresentativeMessage />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
