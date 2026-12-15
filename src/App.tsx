import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Suspense, lazy } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";

import Index from "./pages/Index";

const ServicesPage = lazy(() => import("./pages/Services"));
const ServiceDetailsPage = lazy(() => import("./pages/ServiceDetails"));
const CityServicePage = lazy(() => import("./pages/CityService"));
const GalleryPage = lazy(() => import("./pages/Gallery"));
const BlogListPage = lazy(() => import("./pages/BlogList"));
const BlogPostPage = lazy(() => import("./pages/BlogPost"));
const OffersPage = lazy(() => import("./pages/Offers"));
const AboutPage = lazy(() => import("./pages/About"));
const ContactPage = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PricingPage = lazy(() => import("./pages/Pricing"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicy"));
const DeleteAccountPage = lazy(() => import("./pages/DeleteAccount"));
const TermsOfServicePage = lazy(() => import("./pages/TermsOfService"));
const RefundPolicyPage = lazy(() => import("./pages/RefundPolicy"));
const CookiePolicyPage = lazy(() => import("./pages/CookiePolicy"));
const ServiceCitySeoPage = lazy(() => import("./pages/ServiceCitySeoPage"));
const SitemapPage = lazy(() => import("./pages/SitemapPage"));
const AppsPage = lazy(() => import("./pages/Apps"));
const SharedPackersBookingReview = lazy(() => import("./pages/SharedPackersBookingReview"));

const ChatbotWidget = lazy(() => import("@/components/ChatbotWidget"));

const queryClient = new QueryClient();

function AppShell() {
  const location = useLocation();
  const hideSiteChrome = location.pathname.startsWith("/shared-booking/");

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground shadow-lg"
      >
        Skip to main content
      </a>
      {!hideSiteChrome && <Navbar />}
      <main id="main-content" className="flex-1 flex flex-col">
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/office-relocation" element={<Navigate to="/services/bike-shifting" replace />} />
          <Route path="/services/vehicle-transport" element={<Navigate to="/services/packers-and-movers" replace />} />
          <Route path="/services/warehouse-storage" element={<Navigate to="/services/delivery-services" replace />} />
          <Route path="/services/packing-moving" element={<Navigate to="/services/intra-city-delivery" replace />} />
          <Route path="/services/international-moving" element={<Navigate to="/services/outside-city-services" replace />} />
          <Route path="/services/:slug" element={<ServiceDetailsPage />} />
          <Route path="/city/:citySlug" element={<CityServicePage />} />
          <Route path="/packers-movers-madurai" element={<Navigate to="/city/madurai" replace />} />
          <Route
            path="/packers-movers-ahmedabad"
            element={<ServiceCitySeoPage pageKey="packers-movers-ahmedabad" />}
          />
          <Route path="/mini-truck-mumbai" element={<ServiceCitySeoPage pageKey="mini-truck-mumbai" />} />
          <Route
            path="/intercity-transport-delhi"
            element={<ServiceCitySeoPage pageKey="intercity-transport-delhi" />}
          />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogListPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/apps" element={<AppsPage />} />
          <Route path="/shared-booking/:token" element={<SharedPackersBookingReview />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/delete-account" element={<DeleteAccountPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!hideSiteChrome && <Footer />}
      {!hideSiteChrome && (
        <Suspense fallback={null}>
          <ChatbotWidget />
        </Suspense>
      )}
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
