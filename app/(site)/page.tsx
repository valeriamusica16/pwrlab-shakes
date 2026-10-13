import { CompareSection } from "@/components/home/compare-section";
import { Concept } from "@/components/home/concept";
import { Hero } from "@/components/home/hero";
import { IntegrationSection } from "@/components/home/integration-section";
import { Intentions } from "@/components/home/intentions";
import { LocalSection } from "@/components/home/local-section";
import { Marquee } from "@/components/home/marquee";
import { MenuSection } from "@/components/home/menu-section";
import { ProposalSection } from "@/components/home/proposal-section";
import { SedesSection } from "@/components/home/sedes-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Concept />
      <Intentions />
      <MenuSection />
      <CompareSection />
      <LocalSection />
      <IntegrationSection />
      <SedesSection />
      <ProposalSection />
    </>
  );
}
