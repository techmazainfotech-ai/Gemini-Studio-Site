import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { ImageStrip } from "@/components/site/ImageStrip";
import { Mission } from "@/components/site/Mission";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { CTA } from "@/components/site/CTA";
import { Team } from "@/components/site/Team";
import { Marquee } from "@/components/site/Marquee";
import { Insights } from "@/components/site/Insights";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";

export const Route = createFileRoute("/")({
  component: Index,
  meta: () => [
    { title: "Resonance Digital — VFX, CG & Visual Effects Studio" },
    {
      name: "description",
      content:
        "Resonance Digital is a visual effects and motion design studio crafting cinematic VFX, CG and immersive worlds for film, brands and beyond.",
    },
    { property: "og:title", content: "Resonance Digital — VFX, CG & Visual Effects Studio" },
    {
      property: "og:description",
      content:
        "Cinematic visual effects, CG and motion design for film and brands — by Resonance Digital.",
    },
  ],
  links: () => [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
    },
  ],
});

function Index() {
  return (
    <main className="bg-background text-foreground dark mx-auto min-h-screen max-w-[1424.8px] overflow-x-hidden">
      <Nav />
      <Hero />
      <About />
      <ImageStrip />
      <Mission />
      <Services />
      <Process />
      <CTA />
      <Team />
      <Marquee />
      <Insights />
      <Contact />
      <Footer />
      <FloatingActions />
    </main>
  );
}
