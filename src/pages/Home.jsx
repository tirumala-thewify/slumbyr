import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import ProductGrid from "../components/ProductGrid";
import ProductFinderWizard from "../components/ProductFinderWizard";
import ProductComparison from "../components/ProductComparison";
import {
  FeaturedProduct,
  SleepRange,
  BenefitsSection,
  Testimonials,
  HelpSection,
} from "../components/Sections";
export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <TrustStrip />
      <ProductGrid />
      <ProductFinderWizard />
      <ProductComparison />
      <FeaturedProduct />
      <SleepRange />
      <BenefitsSection />
      <Testimonials />
      <HelpSection />
    </div>
  );
}
