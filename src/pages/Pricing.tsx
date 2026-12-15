import PricingCalculator from "@/components/PricingCalculator";
import { Seo } from "@/components/Seo";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background pt-24">
      <Seo
        title="Packers and Movers Price Estimator & Shifting Quotes"
        description="Calculate an instant moving estimate by pickup city, drop city, and service type with zero hidden charges."
        canonical="/pricing"
      />
      <main className="py-12 lg:py-16">
        <div className="container mx-auto px-6 max-w-3xl text-center mb-6">
          <h1 className="text-3xl lg:text-5xl font-extrabold text-foreground">
            Packers &amp; Movers Pricing &amp; Instant Estimator
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Get an upfront indicative quote for house shifting, bike transport, or truck delivery with clear inclusions and zero hidden fees.
          </p>
        </div>
        <PricingCalculator />
      </main>
    </div>
  );
}
