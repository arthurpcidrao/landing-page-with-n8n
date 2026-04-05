import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import ProductsSection from "@/components/ProductsSection";
import PersonalizationSection from "@/components/PersonalizationSection";
import ComplementSection from "@/components/ComplementSection";
import LifestyleSection from "@/components/LifestyleSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <BenefitsSection />
      <ProductsSection />
      <PersonalizationSection />
      <ComplementSection />
      <LifestyleSection />
      <FinalCTA />
      <Footer />
      <ChatWidget />
    </main>
  );
};

export default Index;
