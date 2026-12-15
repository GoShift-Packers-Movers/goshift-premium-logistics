import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import DownloadAppsSection from "@/components/DownloadAppsSection";
import CTASection from "@/components/CTASection";
import { Seo } from "@/components/Seo";

const Index = () => {
  return (
    <>
      <Seo
        title="Packers & Movers, House Shifting & Truck Transport"
        description="Book verified packers and movers, house shifting, bike transport, and truck delivery across India with upfront pricing and live GPS tracking."
        canonical="/"
        type="website"
      />
      <main className="bg-background">
        <HeroSection />
        <ServicesSection />
        <WhyChooseUs />
        <Testimonials />
        <FAQSection />
        <DownloadAppsSection />
        <CTASection />
      </main>
    </>
  );
};

export default Index;
