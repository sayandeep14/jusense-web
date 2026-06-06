import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Products from "@/components/sections/Products";
import CaseStudiesTeaser from "@/components/sections/CaseStudiesTeaser";
import ResearchTeaser from "@/components/sections/ResearchTeaser";
import Spotlight from "@/components/sections/Spotlight";
import ContactCTA from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Products />
      <CaseStudiesTeaser />
      <ResearchTeaser />
      <Spotlight />
      <ContactCTA />
    </>
  );
}
