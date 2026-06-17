import HeroSection from "@/components/home/HeroSection";
import ProductCollection from "@/components/home/ProductCollection";
import ProductFeature from "@/components/home/ProductFeature";
import BenefitsSection from "@/components/home/BenefitsSection";
import KashmirStory from "@/components/home/KashmirStory";
import IngredientsSection from "@/components/home/IngredientsSection";
import ComparisonSection from "@/components/home/ComparisonSection";
import Testimonials from "@/components/home/Testimonials";
import FAQSection from "@/components/home/FAQSection";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProductCollection />
      <ProductFeature />
      <BenefitsSection />
      <KashmirStory />
      <IngredientsSection />
      <ComparisonSection />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </main>
  );
}
