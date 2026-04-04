import HeroSection from "@/components/HeroSection";
import ProductBanner from "@/components/ProductBanner";
import FeaturesSection from "@/components/FeaturesSection";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ProductBanner />
      <FeaturesSection />
      <CTASection />
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
        © 2026 SoundPro. Todos os direitos reservados.
      </footer>
    </main>
  );
};

export default Index;
