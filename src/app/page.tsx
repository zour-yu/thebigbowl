import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { StorySection } from "@/components/StorySection";
import { VisitSection } from "@/components/VisitSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <StorySection />
        <VisitSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
